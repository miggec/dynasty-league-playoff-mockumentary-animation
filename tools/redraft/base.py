"""Shared pieces for the redraft bills. Run build.py to write ../../redraft/*.html"""
import json,os,html
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'..','..','redraft'); D=json.load(open(os.path.join(HERE,'data.json')))
CUR=['Phil','Nelms','Ben','Tommy','Rosen','Fiely',"O'Keefe",'Aaron','Miguel','George']
ID={'Phil':'phil','Nelms':'nelms','Ben':'ben','Tommy':'tommy','Rosen':'rosen','Fiely':'fiely',"O'Keefe":'okeefe','Aaron':'aaron','Miguel':'miguel','George':'george','tpower84':'tpower','abdulla':'abdulla','Spreadsheet':'sheet','Ghost':'ghost'}
COL=dict(phil='#ffd23f',nelms='#f58f7f',ben='#ffb75e',tommy='#c5cbd6',rosen='#8bb0f5',fiely='#7ccbf4',okeefe='#f7a06f',aaron='#f4b8a0',miguel='#7fd6c4',george='#a9b9ff',tpower='#e3c9f7',abdulla='#a5e0d6',sheet='#f3d9a4',ghost='#8d7bb8')
PAGES=[('index.html','The bill','#f7a9b8'),('semis.html','This weekend','#f9d648'),('cast.html','The cast','#f7b56c'),('seasons.html','Nine seasons','#a8cfe8'),('ghost.html','The ghost','#c9b8e8'),('trades.html','Trades','#8fd8cf'),('money.html','The money','#bfe08a'),('drafts.html','Drafts and keepers','#f4c0e0'),('records.html','Records','#ffcf8a'),('rivals.html','Rivals','#b8d4f7')]
PAPER={p:c for p,_,c in PAGES}
def nm(o): return html.escape(o.replace("'",'’'),quote=False)
def med(o,mood='',cap=None,s=None):
    i=ID[o]; m='' if i in('ghost','sheet','tpower','abdulla') else mood
    return f'<figure class="med"{f" style=--s:{s}px" if s else ""}><span style="--c:{COL[i]}"><img src="img/{i}{"_"+m if m else ""}.webp" width="480" height="600" loading="lazy" alt=""></span><figcaption>{cap or nm(o)}</figcaption></figure>'
def P(*a): return ''.join(f'<p>{x}</p>' for x in a)
def scene(n,alt,cap=''): return f'<figure class="scene"><img src="img/s-{n}.webp" width="1800" height="840" alt="{html.escape(alt)}"{"" if n=="stage" else " loading=lazy"}>{f"<figcaption>{cap}</figcaption>" if cap else ""}</figure>'
_f=[0]
def act(who,title,text,end='',date='',deal=None,id=''):
    """who: [(name,mood),…]; text: paragraphs split by |; deal: [(name,got),(name,got)]"""
    _f[0]+=1; dl=''.join(f'<div><b>{nm(a)} got</b>{b}</div>' for a,b in deal) if deal else ''
    return f'<article class="act{" r" if _f[0]%2==0 else ""}"{f" id={id}" if id else ""}><div class="who">{"".join(med(o,m) for o,m in who)}</div><div>{f"<p class=d>{date}</p>" if date else ""}<h3>{title}</h3>{f"<div class=deal>{dl}</div>" if dl else ""}{P(*text.split("|"))}{f"<p class=end>{end}</p>" if end else ""}</div></article>'
def sec(t,body,sub='',id=''): _f[0]=0; return f'<section{f" id={id}" if id else ""}><h2>{t}</h2>{f"<p class=sub>{sub}</p>" if sub else ""}{body}</section>'
def two(L): return '<div class="two">'+''.join(f'<div>{f"<span class=fig>{a}</span>" if a else ""}<h3>{b}</h3>{P(*c.split("|"))}</div>' for a,b,c in L)+'</div>'
def table(head,rows,num=(),win=None): return '<div class="scroll"><table><thead><tr>'+''.join(f'<th{" class=n" if i in num else ""}>{h}</th>' for i,h in enumerate(head))+'</tr></thead><tbody>'+''.join(f'<tr{" class=w" if win and win(r) else ""}>'+''.join(f'<td{" class=n" if i in num else ""}>{c}</td>' for i,c in enumerate(r))+'</tr>' for r in rows)+'</tbody></table></div>'
def page(f,title,desc,body,js=''):
    t='The redraft league' if f=='index.html' else f'{title} | The redraft league'
    nav=''.join(f'<a href="{"./" if p=="index.html" else p}" style="--t:{c}"{" aria-current=page" if p==f else ""}>{n}</a>' for p,n,c in PAGES)
    red={'semis.html':'#a50f1b','trades.html':'#8f0d18','seasons.html':'#8f0d18','ghost.html':'#7d0c15','rivals.html':'#8f0d18','cast.html':'#8a0c16','records.html':'#8f0d18','money.html':'#8f0d18'}.get(f,'#8f0d18')
    h=f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<title>{t}</title>
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="description" content="{html.escape(desc)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#4b2736">
<meta property="og:title" content="{html.escape(t)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:image" content="https://dynasty.miguelcortes.co.uk/redraft/{"share.jpg" if f=="index.html" else "share/"+f[:-5]+".jpg"}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/ghost.webp">
<link rel="preload" href="fonts/gravitas.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="bill.css">
<style>:root{{--paper:{PAPER[f]};--red:{red}}}</style>
</head>
<body>
<nav aria-label="Pages">{nav}</nav>
<main class="bill"><div class="in">
{body}
</div></main>
<footer><p>From the league’s Sleeper records, August 2018 to Christmas Day 2026. Regular-season figures run to week 15 of 2026. Head-to-head records include playoff and consolation games. A player’s points count only when he was in the starting line-up.</p><p><a href="../">All pages</a> · <a href="../album/">The dynasty league’s sticker album</a></p></footer>
{js}
</body>
</html>
'''
    open(os.path.join(OUT,f),'w').write(h); print(f'{f:14}{len(h)//1024:4} KB')
