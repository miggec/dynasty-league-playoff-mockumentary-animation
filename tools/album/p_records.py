from base import *
ap=lambda x:x.replace("'","’")
def tb(head,rows,r=()):
    return '<table><thead><tr>'+''.join(f'<th{" class=r" if i in r else ""}>{h}</th>' for i,h in enumerate(head))+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td{" class=r" if i in r else ""}>{ap(str(c))}</td>' for i,c in enumerate(x))+'</tr>' for x in rows)+'</tbody></table>'
def chart(W):
    """one row per manager, one dot per regular-season game; W = width in units"""
    wide=W>600; L=118 if wide else 0; H=58 if wide else 82; T=34; r=4.3 if wide else 3
    x=lambda v:L+8+(v-40)/(230-40)*(W-L-18); out=[]; pts=[]
    out.append(''.join(f'<line x1="{x(v):.1f}" x2="{x(v):.1f}" y1="{T-8}" y2="{T+H*12}" stroke="#1b1a22" stroke-opacity=".25"/><text x="{x(v):.1f}" y="{T-14}" text-anchor="middle">{v}</text>' for v in (range(50,226,25) if wide else (50,100,150,200))))
    for i,o in enumerate(ALL_):
        cy=T+H*i+(H/2 if wide else 52)
        me=sorted([(s,y,w,b,t,1) for y,w,a,b,s,t,z in REG if a==o]+[(t,y,w,a,s,0) for y,w,a,b,s,t,z in REG if b==o]); col=[]
        out.append(f'<text x="0" y="{cy+5 if wide else T+H*i+19}" font-weight="800">{ap(o)}</text>')
        placed=[]
        for s,y,w,op,t,won in me:
            px=x(s); lim=23 if wide else 25; best=None
            for j in range(0,int(lim/1.2)*2+1):   # nearest free spot, middle outwards
                dy=((j+1)//2)*1.2*(1 if j%2 else -1)
                gap=min([(px-a)**2+(dy-b)**2 for a,b in placed]+[1e9])
                if gap>=(2*r+.4)**2: best=dy;break
                if best is None or gap>bg: best,bg=dy,gap
            dy=best
            placed.append((px,dy)); pts.append((round(px,1),round(cy+dy,1),won,o,s,op,t,y,w))
    out.append(''.join(f'<circle cx="{a}" cy="{b}" r="{r if w else r-1}" {"" if w else 'fill="none" stroke="#1b1a22" stroke-width="2"'}/>' for a,b,w,*_ in pts))
    return f'<svg viewBox="0 0 {W} {T+H*12+6}" role="img" aria-label="Every regular-season score since 2021, one row for each manager" font-family="Figtree" font-size="16" fill="#1b1a22">{"".join(out)}</svg>',pts
ALL_=['Ben','Nelms','Fiely','Miguel','wisegoldfish','Tommy','Phil','Rosen','LeGarretBlunt','George','Aaron',"O'Keefe"]
def build():
    N=lambda n,h,t:f'<div><span class="n">{n}</span><h3>{h}</h3><p>{t}</p></div>'
    big=[N('227.26','Highest score','Rosen, week 8 of 2022, against Fiely. Two backs with 35.3 each and a backup quarterback playing on his birthday. It is also the biggest win, by 112.28.'),
    N('44.44','Lowest score','George, week 12 of 2022, against Tommy. Three of his starters did not play. Four men on his bench outscored everybody in the team.'),
    N('0.06','Closest game','Tommy 115.06, Nelms 115.00, week 13 of 2024. Six hundredths is a yard and a half of passing.'),
    N('162.72','Highest losing score','LeGarretBlunt, week 14 of 2021. Ben had 166.94. Of the 440 winning scores in this league, 398 have been lower than the one LeGarretBlunt lost with.'),
    N('67.56','Lowest winning score','George, on the opening day of 2023, against Aaron’s 57.98. Aaron’s first game in the league. The two scores together would have lost to one Rosen.'),
    N('53.1','Best game by a starter','Joe Mixon for Ben, week 9 of 2022. Ben had bought him less than three weeks before.'),
    N('49.3','Best game on a bench','De’Von Achane for Nelms, week 3 of 2023. Nelms lost by 44.94. It was the same weekend that George benched Raheem Mostert’s 41.7, from the same Miami team.'),
    N('−4.0','Worst game by a starter','Four of them. George owns three: the Bills defence in 2021, the Titans defence in 2022, and Cooper Rush, a quarterback, in 2024. wisegoldfish has the Jaguars defence.'),
    N('18','Most touchdowns','Ben, week 2 of 2022, on the way to 215.94. Two complete line-ups have managed none: Ben’s in the 2022 third-place game and George’s in week 10 of 2024.')]
    # tables
    m=sorted([(s-t,a,b,s,t,y,w) for y,w,a,b,s,t,z in REG])
    close=tb(['Margin','Result','When'],[(f'{d:.2f}',f'{a} {s:.2f}, {b} {t:.2f}',f'{y}, week {w}') for d,a,b,s,t,y,w in m[:8]])
    blow=tb(['Margin','Result','When'],[(f'{d:.2f}',f'{a} {s:.2f}, {b} {t:.2f}',f'{y}, week {w}') for d,a,b,s,t,y,w in m[::-1][:8]])
    sc=sorted([(s,a,y,w) for y,w,a,b,s,t,z in REG]+[(t,b,y,w) for y,w,a,b,s,t,z in REG])
    hi=tb(['Score','Manager','When'],[(f'{s:.2f}',a,f'{y}, week {w}') for s,a,y,w in sc[::-1][:8]]); lo=tb(['Score','Manager','When'],[(f'{s:.2f}',a,f'{y}, week {w}') for s,a,y,w in sc[:8]])
    # week-number records
    rec={}
    for y,w,a,b,s,t,z in REG:
        rec.setdefault((a,w),[0,0])[0]+=1; rec.setdefault((b,w),[0,0])[1]+=1
    good=sorted([(-(x[0]),o,w) for (o,w),x in rec.items() if x[1]==0 and x[0]>=4]); bad=sorted([(-(x[1]),o,w) for (o,w),x in rec.items() if x[0]==0 and x[1]>=4])
    one=sorted([(o,w) for (o,w),x in rec.items() if x==[1,5]],key=lambda x:x[1]); g5=sorted([(o,w) for (o,w),x in rec.items() if x==[5,1]],key=lambda x:x[1])
    wk=lambda L,f:'<ul class="wk">'+''.join(f'<li>{face(o)}<span><b>{ap(o)}</b><br>week {w}, {f(o,w)}</span></li>' for o,w in L)+'</ul>'
    ff=lambda o,w:f'{rec[o,w][0]}–{rec[o,w][1]}'
    ns=[('Rosen',34),('George',19),('LeGarretBlunt',18),("O'Keefe",15),('wisegoldfish',10),('Phil',9),('Ben',7),('Miguel',6),('Nelms',5),('Aaron',5),('Fiely',4),('Tommy',1)]
    bars=''.join(f'<li><span>{ap(o)}</span><span class="b"><i style="--v:{n/34:.3f}"></i>{n}</span></li>' for o,n in ns)
    ef=[('Ben','85.3%',16),('Nelms','83.5%',18),('Aaron','83.0%',11),('LeGarretBlunt','82.5%',19),('Miguel','81.5%',23),('Rosen','81.3%',22),('Fiely','81.0%',26),('wisegoldfish','80.2%',10),('Tommy','80.0%',25),('Phil','78.8%',31),('George','77.7%',26),("O'Keefe",'76.2%',13)]
    st=[('Ben','11 wins','week 13, 2024 to week 8, 2025'),('Rosen','10 defeats','week 9, 2024 to week 3, 2025'),('Nelms','9 wins','weeks 6 to 14, 2026'),('Phil','9 defeats','weeks 7 to 15, 2023'),("O'Keefe",'8 defeats','weeks 8 to 15, 2026, and still going'),('Nelms','7 wins','twice: 2021 into 2022, and 2023'),('Ben','7 wins','weeks 4 to 10, 2022'),('Tommy','7 wins','weeks 7 to 13, 2025'),('Fiely','7 wins','weeks 9 to 15, 2024'),('Fiely','7 defeats','week 11, 2021 to week 3, 2022'),('George','7 defeats','weeks 8 to 14, 2023'),('Rosen','7 defeats','week 12, 2025 to week 3, 2026'),('Miguel','7 defeats','weeks 6 to 12, 2026')]
    F=lambda o,h,t:f'<div>{face(o)}<h3>{h}</h3><p>{t}</p></div>'
    people=[F('Fiely','Happy birthday to me','32 players have started on their birthday. The best was Blake Corum: 27.5 for Fiely, turning 26, in a win over Phil by 3.22. Trevor Lawrence has done it for Phil twice, 22.2 and 26.2. The worst was T.Y. Hilton, 32, one point.'),
    F('wisegoldfish','The oldest starter','Tom Brady, 45 years and five months, week 17 of 2022. He scored 37.68. Next oldest is Aaron Rodgers at 41 for Phil, then Joe Flacco at 40, also for Phil.'),
    F('Fiely','The youngest starter','Kyle Pitts, 20, for Fiely in the first week the league ever played. Fiely also started Ryan Fitzpatrick, 38, that day. Fitzpatrick got hurt, scored −0.28 and never played again.'),
    F('Aaron','Coming of age','Dylan Sampson started for Aaron on his 21st birthday, scored 9.4 and Aaron won. Nobody younger has played for anyone here on his birthday.'),
    F('Nelms','Sooner or later','217 of Nelms’s starts have been by Oklahoma players, the most from one college by any manager. LeGarretBlunt had 191 from Alabama.'),
    F('Rosen','Wrong club','We gave Rosen the Patriots in the film. He has never started a Patriot. We gave Phil the Chargers and he has started twenty. We gave Miguel the Dolphins; Rosen has started more of them.'),
    F('Tommy','Tommy’s real colours','He was a Raider in the film. He has started 25 Raiders, 84 Chiefs and 116 San Francisco 49ers.'),
    F("O'Keefe",'Eight Browns','O’Keefe was the Browns. He has started a Cleveland player eight times and every one was Shedeur Sanders.'),
    F('Ben','The long drive','Add up every yard passed, run and caught by Ben’s starters and you get 58.6 miles, roughly London to Oxford. Nelms is 0.4 of a mile behind. O’Keefe has gone 13.6.')]
    nums=[('132.36','Ben has scored exactly this three times: week 4 of 2025 and weeks 3 and 14 of 2026. He won all three.'),('125.42','He has scored this one twice, and George once.'),('66.76','Scored by Nelms in 2022 and George in 2023. Both lost. Both sides had reasons.'),('66.60','Rosen, week 6 of 2025. He lost, naturally.'),('99.96','George, week 9 of 2021. One yard short of a hundred. He scored 62.22 the week after.'),('140.00','One of 21 scores to land on a whole number. Nelms got it in 2022 and won. Phil got it in 2026 and lost.')]
    A,pa=chart(1090); B,pb=chart(354)
    dat=lambda p:[[a,b,o,s,op,t,y,w] for a,b,_,o,s,op,t,y,w in p]
    body=f'''<section style="padding-bottom:0"><div class="w"><h1>Records and oddities</h1><p class="lead">Regular season only, unless it says otherwise.</p><div class="nums">{"".join(big)}</div></div></section>
<section><div class="w"><h2>Every score there has been</h2><p class="lead">880 of them. Each dot is one manager’s week. Rosen has the widest spread in the league. O’Keefe has the narrowest, at the wrong end.</p><p class="key"><span class="won"><i></i>won</span><span><i></i>lost</span></p>
<div class="scores a">{A}</div><div class="scores b">{B}</div><p class="readout" aria-live="polite">Point at or tap a dot to see the game.</p></div></section>
<section class="paper"><div class="w"><h2>The lists</h2><div class="cols"><div><h3>Highest</h3>{hi}</div><div><h3>Lowest</h3>{lo}</div><div><h3>Closest</h3>{close}</div><div><h3>Most one-sided</h3>{blow}</div></div>
<div class="cols" style="margin-top:56px"><div><h3>Runs</h3>{tb(["Who","What","When"],st)}</div><div><h3>Odds and ends</h3><p>There has never been a tie. Tommy and Nelms have come closest, twice.</p><p>Every team reached 100 in the same week five times: weeks 1, 2, 3 and 6 of 2021 and week 13 of 2022. It has not happened since.</p><p>Week 5 is the best week for scoring, 123.6 on average. Week 9 is the worst, 110.0.</p><p>The first season is still the highest scoring, at 127.4 a team, though it did have a defence slot. 2023 was the lowest, 109.6. Phil and George were in it.</p><h3>In the playoffs</h3><p>Highest: Fiely’s 168.68 in the 2024 third-place game, a week after it would have been useful. Nelms’s 168.18 in the semi before it is the best that mattered.</p><p>Lowest in the main bracket: Ben’s 51.02, in 2022. Lowest anywhere: O’Keefe’s 49.64 in the 2025 toilet bowl.</p><p>The top seed has won the title once in five years, Nelms in 2023. Second seeds have won it twice, third and fourth seeds once each.</p></div></div></div></section>
<section style="background:#ff7152"><div class="w"><h2>Line-up crimes</h2><div class="cols"><div><h3>Started, did not play</h3><p>Starters who took no part in their game, because of injury, a bye week, or nobody checking.</p><ul class="bars">{bars}</ul></div>
<div><h3>How close to perfect</h3><p>The share of available points each manager has put in the line-up, and the defeats that his best line-up would have won.</p>{tb(["Manager","Used","Avoidable defeats"],ef,(1,2))}</div></div>
<div class="facts"><div class="x"><h3>Perfection</h3><p>Two line-ups in 880 could not have been improved. Rosen, week 11 of 2026, 144.50. Miguel, week 13 of 2026, 158.88. Rosen liked his so much that he has sent out the same nine men every week since.</p></div><div class="x"><h3>88.02 on the bench</h3><p>George, week 14 of 2021. He scored 82.66 with a best possible of 170.68. He also holds second place, 83.86, from the day he scored 44.44.</p></div><div class="x"><h3>Nobody at all</h3><p>Empty slots have been fielded four times: twice by Ben, once each by Fiely and George. Ben’s in the 2021 semi-final was deliberate: he had three defences and trusted none of them not to go negative. His nobody outscored the one Miguel started.</p></div><div class="x"><h3>Three at once</h3><p>George in weeks 10 of 2021 and 12 of 2022, Phil in week 11 of 2021, Rosen in week 10 of 2025 and week 2 of 2026. Three starters missing each time. All five were defeats.</p></div><div class="x"><h3>Nathan Peterman</h3><p>Fiely started him in week 12 of 2022. Peterman did not play. By his standards that was a good day.</p></div><div class="x"><h3>Tommy, week 3 of 2025</h3><p>Left 70 points on the bench, scored 90.18, and won, because Rosen scored 86.40.</p></div></div></div></section>
<section><div class="w"><h2>Cursed and blessed weeks</h2><p class="lead">Records by week number, all six seasons together.</p><div class="cols three"><div><h3>Never lost</h3>{wk([(o,w) for _,o,w in good],ff)}</div><div><h3>Never won</h3>{wk([(o,w) for _,o,w in bad],ff)}</div><div><h3>Won once</h3>{wk(one,ff)}</div></div><p style="margin-top:34px">Week 11 is deadline week. In 2026 he marked it by buying two injured quarterbacks.</p></div></section>
<section class="pop" style="--pop:#c3b4f5"><div class="w"><h2>People</h2><div class="facts">{"".join(people)}</div></div></section>
<section class="paper"><div class="w"><h2>Numbers with a memory</h2><div class="nums">{"".join(f'<div><span class="n" style="font-size:clamp(46px,6vw,70px)">{a}</span><p>{b}</p></div>' for a,b in nums)}</div></div></section>'''
    js='<script>(()=>{const D='+json.dumps({'a':dat(pa),'b':dat(pb)},ensure_ascii=False,separators=(',',':'))+''';const R=document.querySelector('.readout');
for(const k of 'ab'){const s=document.querySelector('.scores.'+k+' svg'),c=[...s.querySelectorAll('circle')];let last=-1;
const go=e=>{const b=s.getBoundingClientRect(),z=s.viewBox.baseVal.width/b.width,x=(e.clientX-b.left)*z,y=(e.clientY-b.top)*z;let m=1e9,i=-1;D[k].forEach((p,j)=>{const d=(p[0]-x)**2+(p[1]-y)**2;if(d<m){m=d;i=j}});if(m>700||i===last)return;
if(last>=0){c[last].setAttribute('r',c[last].dataset.r);c[last].style.stroke='';c[last].style.strokeWidth=''}last=i;c[i].dataset.r=c[i].getAttribute('r');c[i].setAttribute('r',8);c[i].style.stroke='#fff';c[i].style.strokeWidth=3;const[,,o,a,q,t,yr,w]=D[k][i],f=n=>n.replace("'",'’');
R.textContent=`${f(o)} ${a.toFixed(2)}, ${f(q)} ${t.toFixed(2)}. Week ${w}, ${yr}.`};s.addEventListener('pointermove',go);s.addEventListener('pointerdown',go)}})();</script>'''
    extra='.scores.b{display:none}@media(max-width:700px){.scores.a{display:none}.scores.b{display:block}}.wk{list-style:none;margin:0;padding:0;display:grid;gap:12px}.wk li{display:flex;gap:12px;align-items:center;line-height:1.3}.wk .face{--s:54px}.readout{position:sticky;bottom:0;background:var(--bg);padding:10px 0;min-height:0}'
    page('records.html','Records and oddities','Highs, lows, streaks, line-up crimes, cursed weeks and birthday performances.',body,js,extra)
