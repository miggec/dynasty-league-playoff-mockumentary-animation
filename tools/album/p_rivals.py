from base import *
ap=lambda x:x.replace("'","’")
def meet(a,b): return sorted([g for g in GAMES if {g[2],g[3]}=={a,b}],key=lambda g:(g[0],g[1]))
def rec(a,b):
    m=[g for g in meet(a,b) if not g[6]]; w=sum(g[2]==a for g in m); return w,len(m)-w
def line(a,b):
    """form line: one mark per meeting, filled = a won, square = playoffs"""
    return '<span class="form">'+''.join(f'<i class="{"won" if g[2]==a else "lost"}{" p" if g[6] else ""}" title="{g[0]}, week {g[1]}: {ap(g[2])} {g[4]:.2f}, {ap(g[3])} {g[5]:.2f}{" ("+g[6].lower()+")" if g[6] else ""}"></i>' for g in meet(a,b))+'</span>'
def R(a,b,t,txt,flip=False,am='win',bm='sad'):
    w,l=rec(a,b)
    return f'<article class="story{" flip" if flip else ""}"><div class="who">{stk(a,am,ap(a))}{stk(b,bm,ap(b))}</div><div><p class="score">{w}–{l}</p>{line(a,b)}<h3>{t}</h3>{P(*txt.split("|"))}</div></article>'
ST=[
R('Nelms','Phil','Nine and oh, and one','Nelms has played Phil nine times in the regular season and won nine times. Some were close: 100.32 to 97.00 this year. Most were not. It ran through Phil’s fire sale, his 1–14 season and his title season, and it is still running.|Then there is the square at the end of 2025. The one time they have met in a final, Phil won by 1.76.|Nelms would presumably swap all nine.'),
R('Aaron','George','The teabag bet','You all know the terms.|It began on the first Sunday of 2023 with the lowest-scoring regular-season game in league history, 67.56 to 57.98. George has won four of the six. Aaron won the one that mattered, in week 15 of 2025: 116.92 to 103.54, which put George out of the playoffs and Phil into them.|George won the 2026 meeting 125.72 to 119.66.',True,'sad','win'),
R('Fiely',"O'Keefe",'The Tom Bowl','Four played, four won. The first two were by 56.70 and 68.94. The latest was by 14.62.|Fiely has scored 470 points across the four games and O’Keefe 298. Both men are called Tom. Only one of them is winning.'),
R('Nelms','Rosen','The Ed Bowl','Nelms leads seven to three, and that leaves out the big one. In the 2023 final CeeDee Lamb scored 32.7, Nelms won 152.78 to 121.62, and Rosen went home from a second final in a row with nothing.|It was once a good even fight. The first Ed Bowl, on the league’s opening weekend, finished 148.38 to 144.68. By 2025 it was 130.90 to 85.64 and 142.30 to 76.70, with De’Von Achane scoring 37.5 in the second.|Then came the last week of 2026. Nelms had won nine in a row and Rosen had not touched his team all year. Rosen won 145.02 to 102.70. He finished eighth with it.|In six seasons the two Eds have never made a trade with each other.',True),
R('Ben','George','Nine in a row','Nine defeats in a row between week 9 of 2021 and week 1 of 2026. The first was 105.26 to 99.96, the closest George came. The worst was 123.40 to 54.22.|On the tenth attempt, in week 10 of 2026, George won 146.72 to 134.94. George Pickens scored 38.0, Dak Prescott 35.4 and Jaxon Smith-Njigba 27.1.|He had traded for Lamar Jackson three days earlier, so it looked like the start of something.',True),
R('Tommy','Nelms','Six hundredths, then twenty','They have played twelve times. Tommy has won by 0.06, 0.20 and 1.62. Nelms has won by 2.00 and 5.02, and also by 63.68.|The first semi-final between them, in 2021, went to Tommy by 14.74. In 2025 Tommy won by 0.20 in the last week of the season and Nelms won the semi-final seven days later by 36.68.|They are in another one now. The regular season says 6–4 to Nelms and the semi-finals say one each.',False,'',''),
R('Ben','Phil','For a place in the final','This is the third December in a row that they have met in the semis. Ben won by 0.16 in 2024 and took the title. Phil won by 69.60 in 2025 and took the title.|Ben won five of the first seven. Phil has won all four since, including 166.38 to 119.48 in the last week before the playoffs.',True,'',''),
R('Aaron','Fiely','Nobody can explain this','Aaron loses to most people. He has beaten Fiely five times out of seven, by margins that include 0.48 and 2.04. One of them came in 2024, when Fiely lost only three regular-season games all year.|Fiely’s two wins were by 45.30 and 62.06, so he is 27 points ahead on aggregate. Unfortunately it is not a two-legged tie.'),
R('Ben','Miguel','Emperor and doctor','Miguel won two of the first four meetings. Ben has won the seven since, one of them 165.82 to 63.96. They have a semi-final too, in 2021, which Ben won by four points, having left his defence slot empty on purpose.',True),
R('Tommy','LeGarretBlunt','Eight ways to lose','LeGarretBlunt lost to Tommy eight times in the regular season, and four of the eight were by 1.18, 1.24, 5.10 and 7.44. They met once more in the toilet bracket of 2024, in the last game LeGarretBlunt played here. Tommy won that too.'),
R("O'Keefe",'Miguel','The one he can beat','O’Keefe has eight regular-season wins and three of them are against Miguel: 129.24 to 118.68, 93.54 to 76.00, and 87.18 to 60.56, which was his first win of 2026. Miguel got one back in the last week of this season, 92.02 to 74.42. They play again this week in the toilet bracket.',True),
R('Miguel','Rosen','Two emperors, continued','Seven to three to Miguel, plus the 2022 final, plus 166.80 to 108.62 in last year’s toilet bracket. Drake London, whom Rosen traded to Miguel, scored 34.3 of the 150.90 that beat him in 2025.'),
]
ST.insert(2,scene('tea','Aaron celebrating and George crying either side of an enormous mug. The teabag label reads 4–2.','George leads it four to two. Aaron picked his moment.'))
def build():
    cur=ALL; 
    # grid
    head=''.join(f'<th scope="col">{face(o)}<span class="vh">{ap(o)}</span></th>' for o in cur)
    rows=''
    for a in cur:
        r=''
        for b in cur:
            w,l=rec(a,b); c='x' if a==b else 'z' if w+l==0 else 'up' if w>l else 'dn' if w<l else 'ev'
            r+=f'<td class="{c}">{"" if a==b or w+l==0 else f"{w}–{l}"}</td>'
        rows+=f'<tr><th scope="row">{face(a)}<span>{ap(a)}</span></th>{r}</tr>'
    btn=''.join(f'<button type="button" data-o="{ID[o]}" aria-pressed="{"true" if o=="George" else "false"}">{face(o)}{ap(o)}</button>' for o in cur)
    pan=''
    for a in cur:
        L=sorted([b for b in cur if b!=a and meet(a,b)],key=lambda b:-(rec(a,b)[0]/max(1,sum(rec(a,b)))))
        pan+=f'<ul class="h2h" id="h-{ID[a]}"{"" if a=="George" else " hidden"}>'+''.join(f'<li>{face(b)}<b>{ap(b)}</b><span class="wl">{rec(a,b)[0]}–{rec(a,b)[1]}</span>{line(a,b)}</li>' for b in L)+'</ul>'
    ex=[('Tommy','1,113','Tommy has traded so many people that 1,113 points have been scored against him by men he used to own. Jared Goff leads with 141.'),('Phil','985','Phil has had 985. Fourteen of his defeats were by less than an old player scored against him that day.'),('Fiely','960','Fiely has had 960. Patrick Mahomes got 31.7 against him in the 2022 quarter-final, six weeks after leaving. Fiely won anyway.'),('Ben','132','Ben has had 132, and more than half of it was Garrett Wilson.')]
    rv=[('38.9','Dak Prescott for Aaron against George, who had given him up a month before the season. George lost.'),('36.4','Jonathan Taylor for Ben against Fiely, 2025.'),('35.1','Lamar Jackson for Fiely against Tommy, last week of 2024. Fiely took the top seed with it.'),('34.3','Drake London for Miguel against Rosen, 2025.'),('31.8','Chris Olave for Nelms against Tommy, in the 2025 semi-final.')]
    body=f'''<section style="padding-bottom:0"><div class="w"><h1>Rivalries</h1><p class="lead">Pick somebody to see how they have done against everyone else. Each mark is a game, oldest first. Filled is a win, hollow is a defeat, and a square is a playoff or toilet bracket game, which does not count in the record.</p><div class="pick" role="group" aria-label="Choose a manager">{btn}</div>{pan}</div></section>
<section><div class="w"><h2>The ones that matter</h2>{"".join(ST)}</div></section>
<section class="paper"><div class="w"><h2>The whole grid</h2><p class="lead">Read across. Regular season only.</p><div class="scroll" tabindex="0" role="region" aria-label="Head-to-head grid"><table class="grid"><thead><tr><td></td>{head}</tr></thead><tbody>{rows}</tbody></table></div></div></section>
<section class="pop"><div class="w"><h2>Exes</h2><p class="lead">Points scored against you by players you used to have.</p><div class="facts">{"".join(f'<div>{face(o)}<h3>{n}</h3><p>{t}</p></div>' for o,n,t in ex)}</div>
<h3 style="margin:52px 0 6px">The best revenge games</h3><table style="max-width:820px"><tbody>{"".join(f'<tr><td><b>{a}</b></td><td>{b}</td></tr>' for a,b in rv)}</tbody></table></div></section>'''
    js='''<script>document.querySelector('.pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('.pick button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.h2h').forEach(x=>x.hidden=x.id!=='h-'+b.dataset.o)}</script>'''
    extra='''.h2h{list-style:none;margin:0;padding:0;max-width:860px}.h2h[hidden]{display:none}.h2h li{display:grid;grid-template-columns:52px minmax(0,150px) 62px minmax(0,1fr);gap:4px 14px;align-items:center;padding:9px 0;border-top:2px solid var(--ink)}.h2h .face{--s:50px}.wl{font:900 24px/1 Anybody,sans-serif;font-stretch:88%}
.form{display:inline-flex;flex-wrap:wrap;gap:6px}.form i{width:17px;height:17px;border-radius:50%;border:3px solid var(--ink)}.form .won{background:var(--ink)}.form .p{border-radius:3px}
.score{font:900 clamp(54px,8vw,92px)/.86 Anybody,sans-serif;font-stretch:88%;margin:0 0 12px}.story .form{margin-bottom:16px}
.grid{width:auto;min-width:100%}.grid th,.grid td{border:0;padding:4px;text-align:center}.grid tbody th{display:flex;align-items:center;gap:10px;padding-right:14px;text-align:left}.grid .face{--s:42px}.grid tbody td{min-width:58px;height:50px;vertical-align:middle;font-weight:800;border:2px solid #fff;border-radius:8px}.grid .up{background:#8adbb0}.grid .dn{background:#ff9fb5}.grid .ev{background:#e6e4ee}.grid .x{background:#1b1a22}.grid .z{background:none}
@media(max-width:560px){.h2h li{grid-template-columns:50px minmax(0,1fr) auto}.h2h .form{grid-column:2/-1}.grid tbody th span:last-child{display:none}.grid tbody th{padding-right:4px;position:sticky;left:0;background:#fff}.pick button{padding:5px 11px 5px 5px;font-size:16px}}'''
    page('rivalries.html','Rivalries','Every head-to-head in the league since 2021, with the ones that sting.',body,js,extra)
