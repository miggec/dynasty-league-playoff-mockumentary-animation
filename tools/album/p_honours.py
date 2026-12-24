from base import *
ap=lambda x:x.replace("'","’")
I='#1b1a22'
ART=dict(
flag='<path d="M34 14v106" stroke-width="8"/><path d="M36 18q20-12 42 0t42 0l-6 28 6 26q-20 12-42 0t-42 0Z" fill="#fff"/><path d="M62 36v18M86 40v18" fill="none" stroke="#c5cbd6"/>',
padlock='<path d="M44 62V42a26 26 0 0 1 52 0v20" fill="none" stroke-width="12"/><path d="M44 62V42a26 26 0 0 1 52 0v20" fill="none" stroke="#c5cbd6" stroke-width="4"/><rect x="30" y="58" width="80" height="58" rx="9" fill="#ffd23f"/><circle cx="70" cy="82" r="8" fill="#1b1a22"/><path d="M70 84v16" stroke-width="7"/>',
umbrella='<path d="M70 26v80q0 11 11 11t11-11" fill="none" stroke-width="7"/><path d="M18 70Q22 22 70 22t52 48q-9-10-17 0-9-10-18 0-9-10-17 0-9-10-18 0-9-10-17 0-8-10-17 0Z" fill="#8bb0f5"/><path d="M52 70q0-32 18-48 18 16 18 48" fill="none"/><path d="M24 14l-5 10M116 10l-5 10M44 6l-4 9M92 4l-4 9" stroke="#2a62d8"/>',
door='<rect x="26" y="18" width="88" height="100" rx="44" fill="#c5cbd6"/><path d="M70 18v100M26 68h88" stroke-width="7"/><path d="M40 60V44q6-12 20-16v32ZM100 60V44q-6-12-20-16v32Z" fill="#7ccbf4"/><path d="M40 108V78h20v30ZM80 108V78h20v30Z" fill="#7ccbf4"/>',
mask='<path d="M14 50q26-16 56 0 30-16 56 0-2 40-30 40-18 0-26-16-8 16-26 16-28 0-30-40Z" fill="#1b1a22"/><path d="M34 60q14-8 24 4-14 10-24-4ZM106 60q-14-8-24 4 14 10 24-4Z" fill="#fff"/><path d="M44 118q-10-26 16-32M96 118q10-26-16-32" fill="none"/><path d="M50 118q-4-22 20-26 24 4 20 26Z" fill="#8adbb0"/>',
bench='<rect x="14" y="42" width="112" height="16" rx="4" fill="#c98a4b"/><rect x="14" y="64" width="112" height="14" rx="4" fill="#c98a4b"/><rect x="8" y="86" width="124" height="14" rx="4" fill="#e2a462"/><path d="M26 100v18M114 100v18M26 58v28M114 58v28" stroke-width="7"/><circle cx="46" cy="30" r="11" fill="#eab48a"/><circle cx="72" cy="30" r="11" fill="#c78a63"/><circle cx="98" cy="30" r="11" fill="#eab48a"/>',
heart='<path d="M70 114Q14 76 18 44q4-24 27-24 17 0 25 17 8-17 25-17 23 0 27 24 4 32-52 70Z" fill="#f0525f"/><path d="M70 37l-12 20 20 12-16 18 8 27" fill="none" stroke-width="6"/>',
record='<circle cx="70" cy="66" r="50" fill="#1b1a22"/><circle cx="70" cy="66" r="38" fill="none" stroke="#5a5766" stroke-width="2"/><circle cx="70" cy="66" r="29" fill="none" stroke="#5a5766" stroke-width="2"/><circle cx="70" cy="66" r="18" fill="#ff7152"/><circle cx="70" cy="66" r="3" fill="#fff"/><path d="M66 58l5-3v10" fill="none" stroke-width="3"/>',
coin='<ellipse cx="70" cy="66" rx="50" ry="50" fill="#e0a21c"/><ellipse cx="70" cy="66" rx="38" ry="38" fill="#ffd23f"/><path d="M84 46q-24-12-24 12v12q0 12-10 16h38M50 68h26" fill="none" stroke-width="8"/>',
rocket='<path d="M50 96Q34 100 30 118q16-2 26-12ZM90 96q16 4 20 22-16-2-26-12Z" fill="#f0525f"/><path d="M70 6q30 26 24 92H46Q40 32 70 6Z" fill="#fff"/><circle cx="70" cy="50" r="12" fill="#7ccbf4"/><path d="M58 100q-2 12 12 20 14-8 12-20Z" fill="#ffab4a"/>')
def art(k): return f'<svg viewBox="0 0 140 176" class="cup" aria-hidden="true"><g stroke="{I}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" filter="url(#wb)">{ART[k]}<path d="M44 120h52l6 16H38Z" fill="#e2a462"/><rect x="26" y="136" width="88" height="32" rx="4" fill="#8a5a32"/><rect x="42" y="144" width="56" height="15" rx="2" fill="#ffd23f" stroke-width="3"/></g></svg>'
A=[('padlock','Rosen','The Padlock','Same line-up, thirteen weeks running',"From week 5 to week 17 of 2025 Rosen started the same nine men every single week. In week 10 three of them did not play. He won three and lost ten, and the third win was the toilet bowl. Nobody else has gone past four."),
('door','Phil','The Revolving Door','Nineteen starting quarterbacks','Nelms has used seventeen and Rosen fifteen. Ben has used six.'),
('bench','Phil','The Deep Bench','100.8 points a week, unused','The most talented set of substitutes in the league. In 88 games they have averaged more than O’Keefe’s starters.'),
('heart','Fiely','The Broken Heart','Eight defeats with 130 points or more','Rosen has six. The worst of Fiely’s was this year: 144.98, on a day when Phil made 148.06.'),
('mask','Aaron','Smash and Grab','Six wins with fewer than 100 points','Aaron has won 23 games in all, so that is more than a quarter of them. The smallest haul was 84.62, against Fiely.'),
('coin','Tommy','The Lucky Coin','8–3 in games decided by under five points','LeGarretBlunt went 3–6 in the same sort of game, and two of the six were to Tommy.'),
('rocket','Ben','The Space Programme','150 points, 21 times','In 88 regular-season games. Nelms is next on fourteen. O’Keefe has not been up yet.'),
('record','Fiely','One-Hit Wonders','27 players started once and never again','The best single by anyone is Rashaad Penny’s for Nelms: one start, 31.5 points, no follow-up.'),
('umbrella','wisegoldfish','The Umbrella','122.3 points against, every week','The hardest fixture list there has been, for two years, and wisegoldfish still made the playoffs both times. George has had the worst of anyone still here: 120.0.'),
('flag','George','The White Flag','Sixteen defeats by fifty points or more','More than anybody. Aaron has thirteen and Rosen twelve. Ben has two.')]
def shirt(c): return f'<svg viewBox="0 0 80 70" aria-hidden="true"><path d="M26 6 6 18l8 18 8-4v34h36V32l8 4 8-18L54 6q-14 10-28 0Z" fill="{c}" stroke="{I}" stroke-width="4" stroke-linejoin="round"/></svg>'
def nine(o):
    L=D['nine'][o]; g={'QB':'q1','SUPER':'q2','TE':'te'}; n={}
    h=''
    for s,p,v,k in L:
        n[s]=n.get(s,0)+1; a=g.get(s) or {'RB':'r','WR':'w','FLEX':'f'}[s]+str(n[s])
        h+=f'<li class="{a}"><span class="sh">{shirt(COL[ID[o]])}<b>{v}</b></span><strong>{ap(p.replace(" Jr.","").replace(" Sr.","").replace(" III",""))}</strong><em>{k} starts</em></li>'
    return f'<ol class="pitch" id="n-{ID[o]}"{"" if o=="Ben" else " hidden"} aria-label="{ap(o)}’s all-time nine">{h}</ol>'
# letters that somebody has started, the average starter's weight (lb) and height (in), all weeks to week 15 of 2026
ALPHA='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
WT=[('Ben',221.1,73.21),('Rosen',217.6,73.55),('Nelms',217.0,73.08),('Aaron',216.7,72.69),('Tommy',216.2,72.84),('LeGarretBlunt',215.4,72.99),('wisegoldfish',215.3,73.53),('Phil',214.0,73.23),('Miguel',213.9,73.32),('Fiely',213.8,72.43),("O'Keefe",212.9,72.89),('George',212.8,72.91)]
def abc(o):
    B=D['abc'][o]
    return f'<ul class="abc" id="a-{ID[o]}"{"" if o=="Phil" else " hidden"}>'+''.join(f'<li{"" if B[l] else " class=no"}><b>{l}</b>'+(f'<span>{html.escape(ap(B[l][1]))}<br>{B[l][0]:,}</span>' if B[l] else '<span class="vh">nobody</span>')+'</li>' for l in ALPHA)+'</ul>'
def build():
    aw=''.join(f'<article class="aw">{art(k)}<div>{face(o)}<h3>{t}</h3><p class="s">{s}</p><p>{x}</p></div></article>' for k,o,t,s,x in A)
    btn=''.join(f'<button type="button" data-o="{ID[o]}" aria-pressed="{"true" if o=="Ben" else "false"}">{face(o)}{ap(o)}</button>' for o in ALL)
    av=sorted(((sum(v/k for _,_,v,k in D['nine'][o]),o) for o in ALL),reverse=True)
    N=lambda o,h,t:f'<div>{face(o)}<h3>{h}</h3><p>{t}</p></div>'
    abn=''.join(f'<button type="button" data-o="{ID[o]}" aria-pressed="{"true" if o=="Phil" else "false"}">{face(o)}{ap(o)} {sum(1 for l in ALPHA if D["abc"][o][l])}</button>' for o in sorted(ALL,key=lambda o:-sum(1 for l in ALPHA if D["abc"][o][l])))
    print('letters',{o:sum(1 for l in ALPHA if D['abc'][o][l]) for o in ALL})
    ftin=lambda h:f'{int(h//12)}ft {h%12:.1f}in'; stl=lambda w:f'{int(w//14)}st {w%14:.0f}lb'
    wt=''.join(f'<tr><td><b>{ap(o)}</b></td><td class="r">{stl(w)}</td><td class="r">{ftin(h)}</td></tr>' for o,w,h in WT)
    body=f'''<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="wb" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="1" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
<section><div class="w"><h1>Honours</h1><p class="lead">There is only one real trophy. These are the others.</p><div class="aws">{aw}</div></div></section>
<section style="background:#8adbb0"><div class="w"><h2>All-time nines</h2><p class="lead">The best line-up each manager could pick from everyone who has started for him, going by the points they scored while they were his.</p><div class="pick" role="group" aria-label="Choose a manager">{btn}</div>{"".join(nine(o) for o in ALL)}
<h3 style="margin:48px 0 0">If they all turned up on their average day</h3><ul class="bars">{"".join(f'<li><span>{ap(o)}</span><span class="b"><i style="--v:{v/145:.3f}"></i>{v:.1f}</span></li>' for v,o in av)}</ul><p style="margin-top:22px">Eight of Phil’s nine arrived by trade. The ninth, Tyreek Hill, left by one. Ben drafted six of his in a single weekend in 2021.</p></div></section>
<section class="paper"><div class="w"><h2>Namesakes</h2><div class="facts">
{N('Aaron','Aaron and George','Aaron has started a George 52 times, always George Kittle. That is twice as often as George has, whose only George is George Pickens.')}
{N('Ben','Ben and Aaron','Ben has started an Aaron 37 times. Aaron has started one ten times: Aaron Rodgers.')}
{N('Ben','Ben and Ben','Roethlisberger, ten starts in 2021. No Ben has started for anyone since he retired.')}
{N('Nelms','The Eds','Neither Nelms nor Rosen has ever had an Ed on his roster. There has never been an Ed started in this league.')}
{N('Fiely','The Toms','Between them Fiely, Tommy and O’Keefe have never started a Tom. The only one who has played here is Brady, and wisegoldfish had him.')}
{N('Miguel','Justins','The most-started first name in league history is Justin, 207 times. Miguel’s Justin Herbert is 82 of them.')}
</div></div></section>
<section class="pop" style="--pop:#c3b4f5"><div class="w"><h2>The alphabet game</h2><p class="lead">The best player each manager has started for every letter, by surname, with the points he scored for him. Four letters have never been filled by anyone: Q, U, X and Z.</p><div class="pick" role="group" aria-label="Choose a manager">{abn}</div>{"".join(abc(o) for o in ALL)}
<p style="margin-top:26px">Phil is one short of a full set. He needs an I. Tommy has Bucky Irving and has traded Phil plenty of worse people. Ben has been playing for six years with half an alphabet.</p></div></section>
<section><div class="w"><h2>The weigh-in</h2>{scene('seesaw','George high in the air on one end of a seesaw, with Ben at the bottom of the other end.','The two ends of the table.')}<div class="cols"><div><p>The average starter for each manager, by weight and height.</p><table><thead><tr><th>Manager</th><th class="r">Weight</th><th class="r">Height</th></tr></thead><tbody>{wt}</tbody></table></div>
<div><h3>The jockey</h3><p>We drew George as a jockey before anybody had looked this up. He fields the lightest line-ups in the league.</p><h3 style="margin-top:1.4em">Heaviest</h3><p>Ben, week 6 of 2026: nine men, 148 stone. They lost to Phil.</p><h3 style="margin-top:1.4em">Lightest</h3><p>Phil, week 5 of 2023, in the middle of the 1–14 season: 128 and a half stone. They lost to Miguel.</p><h3 style="margin-top:1.4em">Largest and smallest</h3><p>Zach Gentry, 6ft 8in, started once for Rosen. Deuce Vaughn, 5ft 6in, started twice for Phil. KaVontae Turpin, eleven stone four, started once for Aaron.</p></div></div></div></section>
<section class="paper"><div class="w"><h2>Common names</h2><div class="facts">
{N('Ben','The Allens','Ben has started Josh and Keenan Allen together 45 times. No other pair with a surname in common has got past fifteen.')}
{N('Tommy','Johnsons v Williamses','Eleven Johnsons have started in this league and ten Williamses. The Williamses lead 3,089 points to 583. Kyren, the best of them, plays for Tommy.')}
{N('George','George and Georgia','The college George has used most is Georgia, 77 times: Matthew Stafford, George Pickens, James Cook and Sony Michel.')}
{N('LeGarretBlunt','Roll Tide','In eleven games LeGarretBlunt started four Alabama players at once. The record in those games is 3–8.')}
{N('Fiely','Well travelled','Fiely has started players from 55 colleges, more than anyone. One of them is Harvard, for Ryan Fitzpatrick.')}
{N('Phil','Quite a mouthful','Phil’s line-up in week 5 of 2025 has 140 characters in it, from Matthew Stafford to Kenneth Walker III. Aaron once got by with 99.')}
</div></div></section>'''
    js='''<script>[['.pitch','n-'],['.abc','a-']].forEach(([s,k],i)=>{const P=document.querySelectorAll('.pick')[i];P.onclick=e=>{const b=e.target.closest('button');if(!b)return;P.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll(s).forEach(x=>x.hidden=x.id!==k+b.dataset.o)}})</script>'''
    extra='''.abc{list-style:none;margin:0;padding:0;display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(min(30%,150px),1fr))}.abc[hidden]{display:none}.abc li{background:#fff;border:3px solid var(--ink);border-radius:10px;padding:10px;min-height:112px}.abc b{display:block;font:900 34px/1 Anybody,sans-serif}.abc span{display:block;font-weight:600;font-size:15px;line-height:1.3;margin-top:6px}.abc .no{background:none;border-style:dashed}
.aws{display:grid;gap:44px 40px;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));margin-top:44px}.aw{display:grid;grid-template-columns:clamp(104px,30%,170px) minmax(0,1fr);gap:22px;align-items:start}.cup{width:100%;height:auto;overflow:visible}.aw .face{--s:54px;margin-bottom:8px}.aw .s{font-weight:800;margin:.3em 0 .5em}.aw p{margin-bottom:0}
.pitch{list-style:none;margin:26px 0 0;padding:26px 10px 30px;max-width:860px;border:5px solid var(--ink);border-radius:16px;background:repeating-linear-gradient(#2f9e5f 0 58px,#fff 58px 61px,#289054 61px 119px,#fff 119px 122px);color:var(--ink);display:grid;gap:22px 6px;grid-template-columns:repeat(6,minmax(0,1fr));grid-template-areas:"w1 w1 te te w2 w2" ". f1 f1 f2 f2 ." ". q1 q1 q2 q2 ." ". r1 r1 r2 r2 ."}.pitch[hidden]{display:none}
.pitch li{text-align:center;line-height:1.2}.sh{position:relative;display:block;width:clamp(74px,17vw,116px);margin:0 auto -4px}.sh svg{display:block;width:100%}.sh b{position:absolute;inset:34% 0 auto;font:900 clamp(14px,3.3vw,22px)/1 Anybody,sans-serif;font-stretch:70%}
.pitch strong,.pitch em{display:block;width:fit-content;margin:0 auto;background:#fff;font-style:normal;padding:2px 8px;font-size:clamp(13px,2.7vw,16px)}.pitch strong{border-radius:7px 7px 0 0;max-width:100%}.pitch em{border-radius:7px;font-size:13px;margin-top:-1px}
'''+''.join(f'.{a}{{grid-area:{a}}}' for a in ['w1','w2','te','f1','f2','q1','q2','r1','r2'])
    page('honours.html','Honours','Ten silly trophies, everyone’s all-time best line-up, and what happens when a Ben starts a Ben.',body,js,extra)
