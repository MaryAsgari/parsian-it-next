#!/usr/bin/env bash
# Deploy / roll back parsianitco.com on the sahand host. Runs ON the server via the
# GitLab shell runner (user parsian4). The live app is the PM2 process
# "parsianitco.com" (`npm start` in $APP_DIR, port 1875); Apache proxies to it.
#
#   deploy-local.sh deploy <bundle-dir>   # bundle = output of `npm run build:cpanel`
#   deploy-local.sh rollback              # put the newest prev-* release back live
#   deploy-local.sh health [sha]          # wait until healthy (optionally a given build)
set -euo pipefail

APP_DIR="${APP_DIR:-$HOME/parsian}"
RELEASES="${RELEASES:-$HOME/parsian-releases}"
PM2_NAME="${PM2_NAME:-parsianitco.com}"
APP_PORT="${APP_PORT:-1875}"
SITE_URL="${SITE_URL:-https://parsianitco.com}"
KEEP="${KEEP_RELEASES:-3}"
HEALTH_TIMEOUT="${HEALTH_TIMEOUT_SEC:-150}"
SHARED_DIRS=(private/books private/plugins public/uploads/reviews)
SHARED_FILES=(.env .htaccess)

log() { echo "[deploy $(date +%H:%M:%S)] $*"; }
die() { echo "✖ $*" >&2; exit 1; }

live_build() {
  curl -fsS --noproxy "*" --max-time 10 "http://127.0.0.1:${APP_PORT}/api/health/" 2>/dev/null \
    | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);console.log(j.ok?(j.build||"local"):"")}catch{console.log("")}})' || true
}

wait_healthy() { # $1 = expected build sha, or "" for any healthy build
  local want="$1" deadline got code
  deadline=$(( $(date +%s) + HEALTH_TIMEOUT ))
  while [ "$(date +%s)" -lt "$deadline" ]; do
    got="$(live_build)"
    if [ -n "$got" ] && { [ -z "$want" ] || [ "$got" = "$want" ]; }; then
      code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 -L "${SITE_URL}/fa/" || echo 000)
      if [ "$code" = "200" ]; then log "✔ healthy (build=$got, /fa/ 200)"; return 0; fi
      log "… app up (build=$got) but public /fa/ → $code"
    else
      log "… waiting (live build='${got:-down}', want='${want:-any}')"
    fi
    sleep 5
  done
  return 1
}

restart_app() { pm2 restart "$PM2_NAME" >/dev/null 9>&- && log "pm2 restart $PM2_NAME"; }

prune() {
  local i=0 d
  for d in $(ls -1d "$RELEASES"/prev-* 2>/dev/null | sort -r); do
    i=$((i+1)); [ "$i" -le "$KEEP" ] && continue
    rm -rf -- "$d" && log "pruned $(basename "$d")"
  done
  i=0
  for d in $(ls -1d "$RELEASES"/failed-* "$RELEASES"/rolledback-* 2>/dev/null | sort -r); do
    i=$((i+1)); [ "$i" -le 2 ] && continue
    rm -rf -- "$d" && log "pruned $(basename "$d")"
  done
  rm -rf -- "$RELEASES"/next-* 2>/dev/null || true
}

deploy() {
  local bundle="${1:?bundle dir}" sha="${BUILD_SHA:?BUILD_SHA not set}" ts new cur prev f d
  ts="$(date +%Y%m%d%H%M%S)"
  new="$RELEASES/next-$ts-$sha"
  for f in app.js server.js package.json .next node_modules/next public; do
    [ -e "$bundle/$f" ] || die "bundle missing $f — live site untouched"
  done

  log "1/5 stage release → $(basename "$new")"
  cp -a "$bundle" "$new"
  mkdir -p "$new/tmp"

  log "2/5 carry over server-only data"
  if [ -d "$APP_DIR" ]; then
    for d in "${SHARED_DIRS[@]}"; do
      [ -d "$APP_DIR/$d" ] || continue
      mkdir -p "$new/$d"; cp -an "$APP_DIR/$d/." "$new/$d/"
      log "  kept $d ($(find "$APP_DIR/$d" -type f | wc -l) files)"
    done
    for f in "${SHARED_FILES[@]}"; do
      if [ -f "$APP_DIR/$f" ]; then cp -a "$APP_DIR/$f" "$new/$f"; log "  kept $f"; fi
    done
  fi

  cur="$(live_build)"; cur="${cur:-unknown}"
  prev="$RELEASES/prev-$ts-$cur"
  log "3/5 swap: live($cur) → $(basename "$prev"), new($sha) → live"
  if [ -d "$APP_DIR" ]; then mv "$APP_DIR" "$prev"; fi
  mv "$new" "$APP_DIR"
  restart_app

  log "4/5 health check"
  if wait_healthy "$sha"; then
    echo "$sha" > "$RELEASES/CURRENT"
    log "5/5 prune old releases (keep $KEEP)"
    prune
    log "✔ $sha is live at $SITE_URL"
    return 0
  fi

  log "✖ new release unhealthy — rolling back to $cur"
  pm2 logs "$PM2_NAME" --lines 40 --nostream --raw 2>/dev/null 9>&- | tail -40 || true
  mv "$APP_DIR" "$RELEASES/failed-$ts-$sha"
  [ -d "$prev" ] || die "no previous release to restore!"
  mv "$prev" "$APP_DIR"
  restart_app
  if wait_healthy ""; then die "rolled back to $cur — site is up, deploy FAILED"; fi
  die "rollback done but site still unhealthy — check: pm2 logs $PM2_NAME"
}

rollback() {
  local prev ts cur
  prev="$(ls -1d "$RELEASES"/prev-* 2>/dev/null | sort -r | head -1)"
  [ -n "$prev" ] || die "no prev-* release in $RELEASES"
  ts="$(date +%Y%m%d%H%M%S)"; cur="$(live_build)"
  log "rolling back ${cur:-?} → $(basename "$prev")"
  mv "$APP_DIR" "$RELEASES/rolledback-$ts-${cur:-x}"
  mv "$prev" "$APP_DIR"
  restart_app
  wait_healthy "" || die "site unhealthy after rollback"
  live_build > "$RELEASES/CURRENT"
}

mkdir -p "$RELEASES"
exec 9>"$RELEASES/.lock"          # one deploy/rollback at a time
flock -w 600 9 || die "another deploy is running"

case "${1:-}" in
  deploy)   deploy "${2:-cpanel-deploy}" ;;
  rollback) rollback ;;
  health)   wait_healthy "${2:-}" ;;
  *) die "usage: deploy-local.sh deploy <bundle>|rollback|health [sha]" ;;
esac
