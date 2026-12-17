"""SEO crawl of every sitemap URL on a running build.
Usage: npm run build && npx next start -p 3100 &  python3 scripts/seo-crawl.py [base_url] [out_dir]
Writes crawl.json (head tags, JSON-LD types, H1s, words per page), badlinks.json and orphans.json."""
import re, json, sys, os, urllib.request, html, collections
BASE=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:3100').rstrip('/'); PROD='https://parsianitco.com'
OUT=sys.argv[2] if len(sys.argv)>2 else '.'
os.makedirs(OUT, exist_ok=True)
def get(u):
    req=urllib.request.Request(u,headers={'User-Agent':'audit'})
    class NR(urllib.request.HTTPRedirectHandler):
        def redirect_request(self,*a,**k): return None
    op=urllib.request.build_opener(NR)
    try:
        r=op.open(req,timeout=30); return r.status,r.read().decode('utf8','ignore'),r.headers
    except urllib.error.HTTPError as e: return e.code,'',e.headers
sm=get(BASE+'/sitemap.xml')[1]
urls=re.findall(r'<loc>([^<]+)</loc>',sm)
rows=[];links=collections.Counter();inbound=collections.Counter()
def one(pat,s):
    m=re.search(pat,s,re.I|re.S); return html.unescape(m.group(1).strip()) if m else None
for u in urls:
    path=u.replace(PROD,'')
    st,b,h=get(BASE+path)
    head=b.split('</head>')[0]
    r=dict(url=path,status=st,
      lang=one(r'<html[^>]*\blang="([^"]+)"',b),
      title=one(r'<title>(.*?)</title>',head),
      desc=one(r'<meta name="description" content="([^"]*)"',head),
      canonical=one(r'<link rel="canonical" href="([^"]+)"',head),
      robots=one(r'<meta name="robots" content="([^"]+)"',head),
      hreflang=re.findall(r'<link rel="alternate" hrefLang="([^"]+)"',head),
      og_image=one(r'<meta property="og:image" content="([^"]+)"',head),
      h1=len(re.findall(r'<h1[\s>]',b)),
      jsonld=re.findall(r'"@type":"([A-Za-z]+)"',' '.join(re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>',b,re.S))),
      imgs_noalt=len(re.findall(r'<img(?![^>]*\balt=)[^>]*>',b)),
      words=len(re.sub(r'<[^>]+>',' ',re.sub(r'<(script|style)[^>]*>.*?</\1>','',b,flags=re.S)).split()))
    for a in set(re.findall(r'<a[^>]+href="([^"#?]+)',b)):
        if a.startswith('/') and not a.startswith('//'):
            links[a]+=1; inbound[a]+=1
    rows.append(r)
json.dump(rows,open(os.path.join(OUT,'crawl.json'),'w'),ensure_ascii=False,indent=0)
# link check
bad=[]
for l in links:
    st,_,h=get(BASE+l)
    if st>=300: bad.append((l,st,h.get('location') if h else None,links[l]))
json.dump(bad,open(os.path.join(OUT,'badlinks.json'),'w'),ensure_ascii=False)
sm_paths={u.replace(PROD,'') for u in urls}
orph=[p for p in sm_paths if inbound[p]==0]
json.dump(orph,open(os.path.join(OUT,'orphans.json'),'w'))
print(len(rows),'pages', len(links),'internal links', len(bad),'non-200 links', len(orph),'orphans (no inbound from sitemap pages)')
