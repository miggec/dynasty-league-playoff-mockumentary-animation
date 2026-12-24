from base import *
ap=lambda x:x.replace("'","’")
# share of the 225 pairings of each side's fifteen 2026 scores
S26={o:[] for o in CUR}
for g in REG:
    if g[0]==2026: S26[g[2]].append(g[4]); S26[g[3]].append(g[5])
def beat(a,b): return sum(x>y for x in S26[a] for y in S26[b])/len(S26[a])/len(S26[b])
A,B=('Nelms','Tommy'),('Ben','Phil'); oth=lambda o:(A if o in A else B)[1-(A if o in A else B).index(o)]
def title(o): return beat(o,oth(o))*sum(beat(r,oth(r))*beat(o,r) for r in (B if o in A else A))
def avg(o): return sum(S26[o])/15
def wl(a,b):
    G=[g for g in REG if {g[2],g[3]}=={a,b}]; w=sum((g[2]==a)==(g[4]>g[5]) for g in G); return w,len(G)-w
def tie(a,b,sa,sb,t,txt,rows):
    w,l=wl(a,b); p=beat(a,b)
    R=[('This season',*(f'{sum(1 for g in REG if g[0]==2026 and ((g[2]==o and g[4]>g[5]) or (g[3]==o and g[5]>g[4])))}–{sum(1 for g in REG if g[0]==2026 and ((g[2]==o and g[4]<g[5]) or (g[3]==o and g[5]<g[4])))}' for o in(a,b))),('Seed',sa,sb),('Points a game',f'{avg(a):.1f}',f'{avg(b):.1f}'),('Best this year',f'{max(S26[a]):.2f}',f'{max(S26[b]):.2f}'),('Wins over the other, regular season',w,l)]+rows
    return f'''<article class="tie"><div class="vs">{stk(a,"",ap(a))}<span>v</span>{stk(b,"",ap(b))}</div><div><h3>{t}</h3>{P(*txt.split("|"))}
<table class="tape"><thead><tr><th class="r">{a}</th><th><span class="vh">Measure</span></th><th>{b}</th></tr></thead><tbody>{"".join(f'<tr><td class="r"><b>{x}</b></td><td>{k}</td><td><b>{y}</b></td></tr>' for k,x,y in R)}</tbody></table>
<p class="odd"><span class="split" aria-hidden="true"><i style="width:{p*100:.0f}%"></i></span>Play every one of {a}’s fifteen scores this year against every one of {b}’s and {a if p>.5 else b} wins {max(p,1-p)*100:.0f}% of the time.</p></div></article>'''
def fin(a,b,h,txt,wa,wb):
    p=beat(a,oth(a))*beat(b,oth(b))
    return f'<div class="fin"><div class="faces">{face(a)}{face(b)}</div><h3>{a} v {b}</h3><p><b>{p*100:.0f}% likely. {h}</b> {txt}</p><p><b>If {a} wins:</b> {wa}</p><p><b>If {b} wins:</b> {wb}</p></div>'
def build():
    F=[g for g in PLAY if g[6]=='Final']; SF=[g for g in PLAY if g[6]=='Semi-final']
    hi=lambda L:max(((max(g[4],g[5]),g[2] if g[4]>g[5] else g[3],g[0]) for g in L)); ls=lambda L:max(((min(g[4],g[5]),g[3] if g[4]>g[5] else g[2],g[0]) for g in L)); mg=lambda L,f:f(((abs(g[4]-g[5]),g) for g in L),key=lambda x:x[0])
    print('final hi',hi(F),'semi hi',hi(SF),'semi loser',ls(SF),'final loser',ls(F),'low winner',min((max(g[4],g[5]),g[2] if g[4]>g[5] else g[3],g[0]) for g in F+SF),mg(SF,min),mg(SF,max),mg(F,min),mg(F,max)); print({o:round(title(o),3) for o in A+B})
    n=lambda t,v,x:f'<tr><td>{t}</td><td class="r"><b>{v}</b></td><td>{x}</td></tr>'
    who=lambda q:f'{ap(q[1])}, {q[2]}'; gm=lambda q:f'{ap(q[1][2])} over {ap(q[1][3])}, {q[1][0]}'
    tb=n('Best score in a semi-final',f'{hi(SF)[0]:.2f}',who(hi(SF)))+n('Best score in a final',f'{hi(F)[0]:.2f}',who(hi(F)))+n('Most points and still lost a semi',f'{ls(SF)[0]:.2f}',who(ls(SF)))+n('Most points and still lost a final',f'{ls(F)[0]:.2f}',who(ls(F)))+n('Closest semi',f'{mg(SF,min)[0]:.2f}',gm(mg(SF,min)))+n('Biggest semi',f'{mg(SF,max)[0]:.2f}',gm(mg(SF,max)))+n('Closest final',f'{mg(F,min)[0]:.2f}',gm(mg(F,min)))+n('Biggest final',f'{mg(F,max)[0]:.2f}',gm(mg(F,max)))
    T=sorted(A+B,key=lambda o:-title(o)); bars=''.join(f'<li><span>{o}</span><span class="b"><i style="--v:{title(o)/.4:.3f}"></i>{title(o)*100:.0f}%</span></li>' for o in T)
    st=lambda o,h,t:f'<div>{face(o)}<h3>{h}</h3><p>{t}</p></div>'
    body=f'''<section style="padding-bottom:0"><div class="w"><h1>The last four</h1><p class="lead">Written on Christmas Eve 2026, before a semi-final had been scored. Nelms plays Tommy and Ben plays Phil. Both ties are repeats of last year’s semis.</p>{scene('dinner','Nelms, Tommy, Ben and Phil in paper hats round a Christmas dinner table, with the trophy on the serving dish.','One of them is going home with it.')}</div></section>
<section><div class="w">{tie('Nelms','Tommy','1st','4th','The best team there has been, and a man selling helmets','This is their third semi-final. Tommy won the first by 14.74 in 2021 and Nelms won last year’s by 36.68.|Nelms has won both meetings this season, the second of them 152.76 to 89.08. He has also beaten Ben and Phil, so none of the other three has laid a glove on him.|Three of their ten regular-season meetings were settled by less than two points. Tommy won all three.',[('Semi-finals won',3,1),('Finals lost',2,1),('Titles',1,0)])}
{tie('Ben','Phil','2nd','3rd','Third December running','In 2024 Ben won by 0.16 and took the title. In 2025 Phil won by 69.60 and took the title.|Phil has won the last four meetings. The latest was in the last week of this season: 166.38 to 119.48. It ended a run of four straight defeats for Phil and four straight wins for Ben.|Ben has lost this fixture four times in a row with Josh Allen in the team every time.',[('Semi-finals won',2,1),('Finals lost',0,0),('Titles',2,1)])}</div></section>
<section class="paper"><div class="w"><h2>What each of them wants</h2><div class="facts">
{st('Nelms','A fourth final in a row','Nobody else has made more than two running. He won the first and lost the next two. The top seed has won this league once in five years, and that was him.')}
{st('Ben','A third title','Nobody else has two. He and Nelms have also won 67 games each, counting every kind there is, so one more puts somebody in front.')}
{st('Phil','To keep it','No champion has ever won it again the next year. Only one has even got back to the final: Nelms, in 2024.')}
{st('Tommy','A first one','Fifth time in the playoffs, no titles and 52 trades. His one final was in 2021. The last fourth seed to get in was Phil, and look what happened. His quarterback, Brock Purdy, turns 27 on the Sunday.')}
{st('George','Nothing','Fifth. He and Fiely are the only two with no game this weekend.')}</div></div></section>
<section style="background:#ffcf33"><div class="w"><h2>Four possible finals</h2><p class="lead">Three of them have happened before.</p><div class="fins">
{fin('Nelms','Phil','A rematch of 2025.','Phil won that by 1.76. It is the only time in eleven games he has beaten Nelms.','order is restored, a year late.','he is the first to keep the title, and Nelms has lost three finals in a row.')}
{fin('Nelms','Ben','A rematch of 2024.','Ben won that 150.72 to 106.32. Nelms won this year’s only meeting, 124.14 to 111.86.','he has two titles, level with Ben.','he has three, and two of them came off Nelms.')}
{fin('Tommy','Phil','This one would be new.','They met in a 2021 quarter-final, which Tommy won 129.06 to 88.14. Tommy has won both games this year.','he has a title, and the van gets a new sign.','back-to-back, having finished fourth and third.')}
{fin('Tommy','Ben','A rematch of 2021.','Ben won that 162.30 to 112.86. He has won both games this year too, one of them 152.08 to 151.22.','he has waited five years for this.','he has three titles and Tommy has been the other man in two of them.')}</div>
<h3 style="margin-top:56px">Who wins it</h3><p>From the same sum: this year’s scores, every one against every other. It knows nothing about injuries, and neither does George.</p><ul class="bars" style="max-width:620px">{bars}</ul></div></section>
<section><div class="w"><div class="cols"><div><h2>Numbers to beat</h2><table class="beat" style="margin-top:24px"><tbody>{tb}</tbody></table></div>
<div><h2>Meanwhile, downstairs</h2><p style="margin-top:24px">O’Keefe plays Miguel and Aaron plays Rosen. The two losers meet in the toilet bowl, and the loser of that is the winner.</p><p>O’Keefe is the holder. Phil is the only man to have won it twice in a row. O’Keefe has beaten Miguel three times out of four, but Miguel won the last one, on the final weekend.</p><p>Rosen would be a two-time winner. He also has <a href="whatif.html">the travelling belt</a> with him, and has not logged a move since May 2025. Aaron and Miguel have never won the toilet bowl.</p></div></div></div></section>'''
    extra='''.tie{display:grid;gap:26px 48px;padding:clamp(30px,4.5vw,56px) 0;border-top:4px solid var(--ink)}.tie:first-child{border:0;padding-top:0}@media(min-width:900px){.tie{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}}
.vs{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;align-self:start;max-width:460px}.vs>span{font:900 34px/1 Anybody,sans-serif}.tie h3{margin-bottom:.7em}
.tape{margin-top:24px;max-width:600px}.tape td,.tape th{width:27%}.tape td:nth-child(2),.tape th:nth-child(2){width:46%;text-align:center}.tape .r{text-align:right}
.beat td{padding-right:14px}.beat td:nth-child(2){white-space:nowrap}
.odd{margin-top:22px}.split{display:block;height:20px;border:3px solid var(--ink);border-radius:6px;overflow:hidden;background:#fff;margin-bottom:10px;max-width:600px}.split i{display:block;height:100%;background:var(--ink)}
.fins{display:grid;gap:40px 48px;margin-top:40px}@media(min-width:760px){.fins{grid-template-columns:1fr 1fr}}.fin h3{margin:.5em 0}'''
    page('lastfour.html','The last four','The 2026 semi-finals: the history, the odds and what each of them stands to win.',body,'',extra)
