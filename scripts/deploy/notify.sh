#!/bin/sh
# Optional Telegram alert. Needs TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID CI variables;
# silently does nothing without them. Only alerts on failure (and on deploy success).
STATUS="$1"; MSG="$2"
[ -z "$TELEGRAM_BOT_TOKEN" ] || [ -z "$TELEGRAM_CHAT_ID" ] && exit 0
case "$STATUS:$CI_JOB_NAME" in
  success:uptime) exit 0 ;;
esac
ICON="✅"; [ "$STATUS" = "success" ] || ICON="🚨"
TEXT="$ICON parsianitco.com — $MSG — $STATUS
$CI_JOB_URL"
if command -v curl >/dev/null 2>&1; then
  curl -s --max-time 15 "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage" \
    --data-urlencode "chat_id=${TELEGRAM_CHAT_ID}" --data-urlencode "text=${TEXT}" >/dev/null || true
else
  node -e 'fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text:process.argv[1]})}).catch(()=>{})' "$TEXT" || true
fi
exit 0
