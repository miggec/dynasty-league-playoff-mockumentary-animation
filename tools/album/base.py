"""Shared pieces for the sticker album pages. Run build.py to write ../../album/*.html"""
import json,os,html
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'..','..','album')
D=json.load(open(os.path.join(HERE,'data.json')))
GAMES=D['games']; REG=[g for g in GAMES if not g[6]]; PLAY=[g for g in GAMES if g[6]]
CUR=['Phil','Nelms','Ben','Tommy','Rosen','Fiely',"O'Keefe",'Aaron','Miguel','George']; ALL=CUR+['wisegoldfish','LeGarretBlunt']
ID={'Phil':'phil','Nelms':'nelms','Ben':'ben','Tommy':'tommy','Rosen':'rosen','Fiely':'fiely',"O'Keefe":'okeefe','Aaron':'aaron','Miguel':'miguel','George':'george','wisegoldfish':'wise','LeGarretBlunt':'blunt'}
COL=dict(phil='#ffd23f',nelms='#f58f7f',ben='#ffab4a',tommy='#c5cbd6',rosen='#8bb0f5',fiely='#7ccbf4',okeefe='#f7936a',aaron='#f4b8a0',miguel='#7fd6c4',george='#a9b9ff',wise='#a9e08b',blunt='#cfc6e6')
PAGES=[('index.html','Cover','#ff7152'),('lastfour.html','Last four','#b9e3a0'),('managers.html','Managers','#8fd3f0'),('seasons.html','Seasons','#73d0c8'),('trades.html','Trades','#ffcf33'),('records.html','Records','#8adbb0'),('rivalries.html','Rivalries','#ff9fb5'),('whatif.html','What if','#ffab5e'),('drafts.html','Drafts','#c3b4f5'),('passports.html','Passports','#eebf8c'),('ledger.html','Every trade','#d7e65a'),('honours.html','Honours','#ffd98a'),('quiz.html','Quiz','#ff8f9c')]
CNAME=dict((p,c) for p,_,c in PAGES)
def img(o,mood='',size=480,alt=None,lazy=True):
    i=ID[o]
    if i in('wise','blunt'): mood=''
    return f'<img src="img/{i}{"_"+mood if mood else ""}.webp" width="480" height="576" alt="{html.escape(alt if alt is not None else "")}"{" loading=lazy" if lazy else ""}>'
def face(o,mood='',s=None): return f'<span class="face" style="--c:{COL[ID[o]]}{f";--s:{s}px" if s else ""}">{img(o,mood)}</span>'
_n=[0]
def num(): _n[0]+=1; return _n[0]
def stk(o,mood='',cap=None,foil=False,lazy=True):
    """a sticker: white border, flat colour, cartoon, caption and album number"""
    return f'<figure class="stk{" foil" if foil else ""}" style="--c:{COL[ID[o]]}"><div class="f">{img(o,mood,lazy=lazy)}</div><figcaption><span>{cap or o}</span><span class="no">{num()}</span></figcaption></figure>'
def scene(name,alt,cap):
    """a wide drawing from toon/scenes.js with a line underneath"""
    return f'<figure class="scene"><img src="img/s-{name}.webp" width="1800" height="840" loading="lazy" alt="{html.escape(alt)}"><figcaption>{cap}</figcaption></figure>'
def nav(cur):
    return '<nav class="nav" aria-label="Album pages"><div class="w">'+''.join(f'<a href="{"./" if p=="index.html" else p}"{" aria-current=page" if p==cur else ""} style="--bg:{c}">{t}</a>' for p,t,c in PAGES)+'</div></nav>'
def page(f,title,desc,body,js='',extra=''):
    ph=nav(f); t=f'{title}' if f=='index.html' else f'{title} | Dynasty Warriors sticker album'
    h=f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<title>{t}</title>
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="description" content="{html.escape(desc)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#1b1a22">
<meta property="og:title" content="{html.escape(t)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:image" content="https://dynasty.miguelcortes.co.uk/album/{"share.jpg" if f=="index.html" else "share/"+f[:-5]+".jpg"}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/george.webp">
<link rel="preload" href="fonts/anybody.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="album.css">
<style>:root{{--bg:{CNAME[f]}}}{extra}</style>
</head>
<body>
{ph}
<main>
{body}
</main>
<footer><div class="w"><p>Scores, line-ups, trades and waivers come from the league’s Sleeper records, 29 August 2021 to 24 December 2026. Regular-season figures run to week 15 of 2026, with the semi-finals still to be decided. “Points” means points scored in a manager’s starting line-up unless it says otherwise.</p><p><a href="../">All Dynasty Warriors pages</a> · <a href="../2026/">Watch the 2026 season film</a></p></div></footer>
{js}
</body>
</html>
'''
    open(os.path.join(OUT,f),'w').write(h); print(f'{f:16}{len(h)//1024:5} KB')
def P(*a): return ''.join(f'<p>{x}</p>' for x in a)
