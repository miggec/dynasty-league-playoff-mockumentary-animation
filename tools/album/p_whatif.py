from base import *
ap=lambda x:x.replace("'","’")
def belt():
    h='Ben'; R=[['Ben',2021,17,0,'']]
    for y,w,a,b,s,t,z in sorted([g for g in GAMES if (g[0],g[1])>(2021,17)],key=lambda g:(g[0],g[1])):
        if h not in(a,b) : continue
        if a==h: R[-1][3]+=1
        else: R.append([a,y,w,0,f'{s:.2f}–{t:.2f} v {b}']); h=a
    return R
FZ={2021:('Nelms',12,'George, 6; Fiely, 4'),2022:('Ben',12,''),2023:('Rosen',11,''),2024:('Nelms',12,''),2025:('Nelms',15,''),2026:('Rosen',15,'')}
FT=[('Rosen',115.5,'Jordan Love, Christian McCaffrey, Kirk Cousins, Derrick Henry'),('Nelms',110.3,'Chuba Hubbard, Dak Prescott, CeeDee Lamb, Jonathan Taylor'),('Ben',92.6,'Josh Allen, Ja’Marr Chase, Amon-Ra St. Brown, Aaron Jones'),('Miguel',89.9,'D’Andre Swift, Justin Herbert, Aaron Rodgers, Travis Kelce'),('wisegoldfish',73.8,'Joe Burrow, Javonte Williams, Trevor Lawrence, George Kittle'),('Fiely',65.9,'Patrick Mahomes, Tee Higgins, Rhamondre Stevenson, Kyle Pitts'),('Tommy',62.1,'Jared Goff, Justin Jefferson, T.J. Hockenson, Deebo Samuel'),('George',52.7,'Tony Pollard, Matthew Stafford, Deshaun Watson, Mike Gesicki'),('Phil',42.4,'DJ Moore, Saquon Barkley, Travis Etienne, Samaje Perine'),('LeGarretBlunt',39.0,'Baker Mayfield, Davante Adams, Josh Jacobs, Tyler Higbee')]
AP=[('Ben',62,61.7),('Nelms',61,56.7),('Tommy',54,48.1),('Fiely',46,47.8),('Miguel',48,47.4),('Phil',40,40.4),('Rosen',36,38.8),('George',31,31.8),('Aaron',23,23.3),('LeGarretBlunt',18,22.4),('wisegoldfish',13,13.1),("O'Keefe",8,8.3)]
def build():
    R=belt(); C={};DF={}
    for o,y,w,d,_ in R: C[o]=C.get(o,0)+1; DF[o]=DF.get(o,0)+d
    print('belt',len(R),C,DF)
    li=''.join(f'<li{" class=big" if d>=3 else ""}>{face(o)}<span><b>{ap(o)}</b> {y}, week {w}{f"<br>{ap(t)}" if t else "<br>won the first title"}{f"<br>{d} defence{"s" if d!=1 else ""}" if d else ""}</span></li>' for o,y,w,d,t in R)
    W=lambda o,m,h,t:f'<div>{stk(o,m,ap(o))}<h3>{h}</h3>{P(*t.split("|"))}</div>'
    whats=[W('George','sad','…George had beaten Aaron in week 15 of 2025','He lost 116.92 to 103.54. Win it and he is 7–8, level with Phil and Fiely and ahead of both on points. George is fourth. Phil, the eventual champion, is out.|Using the scores everyone actually made, George then beats Ben in the semi-final, 148.24 to 90.52, and loses the final to Nelms, 139.86 to 125.86. Even in the good universe he comes second.'),
    W('Phil','win','…Phil had started Bryce Young in the 2024 semi','He started Matthew Stafford, who scored 7.0, and lost by 0.16. Young had 27.1 on the bench. Phil’s score the week after was 138.90 and Nelms, his opponent, made 106.32. That makes it back-to-back titles, the first of them a year after going 1–14.'),
    W('Rosen','sad','…Rosen had started Mike Evans in the 2022 final','Evans scored 43.7 on the bench. D’Onta Foreman, Stefon Diggs and Jaylen Waddle started and scored 13.8 between them. Swap him for any one of them and Rosen wins comfortably. He is still looking for a first title.'),
    W('Nelms','','…Nelms had started Jalen McMillan in the 2025 final','Lamb to McMillan is worth 7.8 points, and he lost by 1.76. That is two titles for Nelms and none for Phil. In fairness the same goes for Phil’s bench, which could have made it 173.'),
    W('Tommy','sad','…Tommy had beaten Phil in week 14 of 2022','Tommy was 10–3 and Phil was 3–10, having sold most of his team, some of it to Tommy. Phil won 109.58 to 89.68. That cost Tommy a week off and handed it to Miguel.|Without the bye, Miguel plays Fiely in the quarter-final. That week Miguel scored 126.54. Fiely scored 160.06. Miguel’s only title rests on it.'),
    W('George','','…the playoffs still had six places','They did in 2021 and 2022, when George finished ninth and tenth. The league cut it to four in 2023. He has since finished sixth and fifth.')]
    sw=json.dumps({y:{ID[a]:{ID[b]:v for b,v in r.items()} for a,r in d.items()} for y,d in D['swap'].items()},separators=(',',':'))
    names=json.dumps({ID[o]:[ap(o),COL[ID[o]]] for o in ALL},ensure_ascii=False)
    ys=''.join(f'<button type="button" class="t" data-y="{y}" aria-pressed="{"true" if y==2025 else "false"}">{y}</button>' for y in range(2021,2027))
    os_=''.join(f'<button type="button" data-o="{ID[o]}" aria-pressed="{"true" if o=="George" else "false"}">{face(o)}{ap(o)}</button>' for o in ALL)
    body=f'''<section style="padding-bottom:0"><div class="w"><h1>What if</h1><p class="lead">The league as it nearly was, and some other ways of deciding who won it.</p><div class="whats">{"".join(whats)}</div></div></section>
<section class="paper"><div class="w"><h2>The travelling belt</h2><p class="lead">Boxing rules. Ben won the first championship, so Ben held the belt. Whoever beats the holder takes it, in any game, including the playoffs.</p>{scene('belt','Rosen celebrating in a championship belt between a sad Nelms and Ben.','The holder.')}
<p style="margin-top:1em">It has changed hands {len(R)-1} times. Ben has had it {C["Ben"]} times and defended it {DF["Ben"]}; Nelms {C["Nelms"]} times with {DF["Nelms"]} defences. George has held it twice, for a week each time. O’Keefe got it in 2025 by beating Tommy and lost it seven days later by 75 points. LeGarretBlunt and wisegoldfish held it five times between them and never defended it. By luck, it has been on the line in every championship final since.</p><p><b>The holder today is Rosen</b>, who took it off Nelms on the last weekend of the season, and has taken it into the toilet bracket, where Aaron is waiting. So for the first time the final will be played without it.</p>
<ol class="belt">{li}</ol></div></section>
<section style="background:#8adbb0"><div class="w"><h2>Nobody ever touches anything</h2><p class="lead">Take the ten teams exactly as they left the startup draft in August 2021. No trades, no waivers, no rookies. Pick the best line-up from what is left every week, and play the real fixtures.</p>
<div class="cols" style="margin-top:36px"><div><h3>Best record each year</h3><table><thead><tr><th>Year</th><th>Team</th><th class="r">Record</th></tr></thead><tbody>{"".join(f'<tr><td>{y}</td><td>{o}</td><td class="r">{w}–{(14 if y<2023 else 15)-w}</td></tr>' for y,(o,w,_) in FZ.items())}</tbody></table>
<p style="margin-top:22px">Rosen goes <b>15–0 in 2026</b>. In the real world he traded away McCaffrey, Henry and Cousins from that team, and went 6–9.</p><p>George goes 0–15 in 2025. Phil, champion that year in life, goes 3–12.</p></div>
<div><h3>What is left in 2026</h3><table><thead><tr><th>Draft room</th><th>Best four still scoring</th><th class="r">A game</th></tr></thead><tbody>{"".join(f'<tr><td><b>{o}</b></td><td>{t}</td><td class="r">{n}</td></tr>' for o,n,t in FT)}</tbody></table></div></div></div></section>
<section><div class="w"><h2>Borrow a fixture list</h2><p class="lead">The same scores in the same weeks against somebody else’s opponents.</p><div class="pick" role="group" aria-label="Season">{ys}</div><div class="pick" role="group" aria-label="Manager">{os_}</div><p class="res" id="swt" aria-live="polite"></p><ul class="bars" id="sw"></ul></div></section>
<section class="paper"><div class="w"><h2>Who has been lucky</h2><p class="lead">Suppose you played all nine other teams every week. That gives a fair number of wins. Here is what you got instead.</p><table style="max-width:760px;margin-top:26px"><thead><tr><th>Manager</th><th class="r">Fair</th><th class="r">Actual</th><th class="r">Luck</th></tr></thead><tbody>{"".join(f'<tr><td>{ap(o)}</td><td class="r">{f:.1f}</td><td class="r">{w}</td><td class="r"><b>{"+" if w-f>0 else "−"}{abs(w-f):.1f}</b></td></tr>' for o,w,f in sorted(AP,key=lambda x:-(x[1]-x[2])))}</tbody></table>
<p style="margin-top:24px">Phil has put up the second-best score of the week and lost, three times. George and Miguel have each put up the second-worst and won, three times.</p></div></section>'''
    js='<script>(()=>{const S='+sw+',N='+names+''';let y='2025',o='george';const T=document.getElementById('swt'),U=document.getElementById('sw');
function go(){const r=S[y][o];document.querySelectorAll('.pick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.y?b.dataset.y===y:b.dataset.o===o));
if(!r){T.textContent=`${N[o][0]} was not in the league in ${y}.`;U.replaceChildren();return}
const k=Object.entries(r).sort((a,b)=>b[1][0]-a[1][0]),me=r[o],hi=k[0][1][0],lo=k[k.length-1][1][0];
T.textContent=`${N[o][0]} went ${me[0]}–${me[1]} in ${y}. `+(me[0]===hi&&hi>lo?'No other schedule would have given more wins.':me[0]===lo&&hi>lo?'No other schedule would have given fewer.':`Other schedules would have given between ${lo} and ${hi} wins.`);
U.replaceChildren(...k.map(([p,v])=>{const l=document.createElement('li'),a=document.createElement('span'),b=document.createElement('span'),i=document.createElement('i');a.textContent=p===o?'Own fixtures':N[p][0]+'’s';if(p===o)a.style.fontWeight=900;b.className='b';i.style.setProperty('--v',v[0]/(v[0]+v[1]));if(p===o)i.style.background='#d6362a';b.append(i,`${v[0]}–${v[1]}`);l.append(a,b);return l}))}
document.querySelectorAll('.pick').forEach(p=>p.onclick=e=>{const b=e.target.closest('button');if(!b)return;b.dataset.y?y=b.dataset.y:o=b.dataset.o;go()});go()})();</script>'''
    extra='''.whats{display:grid;gap:52px 40px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));margin-top:44px}.whats .stk{width:180px;margin-bottom:18px}.whats h3{margin-bottom:.5em}
.belt{list-style:none;margin:36px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:16px 18px}.belt li{display:flex;gap:11px;align-items:flex-start;line-height:1.35;font-size:16px}.belt .face{--s:50px;border-color:var(--ink)}.belt .big .face{--s:72px;border-width:5px}
#swt{margin:0 0 6px;font-size:20px}'''
    page('whatif.html','What if','A travelling title belt, borrowed schedules, and the league where nobody ever traded.',body,js,extra)
