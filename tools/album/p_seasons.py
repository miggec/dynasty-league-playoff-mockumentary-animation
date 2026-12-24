from base import *
ap=lambda x:x.replace("'","’")
def table(y):
    N=14 if y<2023 else 15; own=sorted({o for g in GAMES if g[0]==y for o in g[2:4]},key=ALL.index); w=dict.fromkeys(own,0); pf=dict.fromkeys(own,0.); H={o:[] for o in own}
    for k in range(1,N+1):
        for g in REG:
            if g[0]==y and g[1]==k: w[g[2]]+=1; pf[g[2]]+=g[4]; pf[g[3]]+=g[5]
        r=sorted(own,key=lambda o:(-w[o],-pf[o])); [H[o].append(i+1) for i,o in enumerate(r)]
    return N,r,w,pf,H
SS=[
(2021,'Ben','#ffab5e','Fifty points from a rookie',
'Ben never led the table. Miguel was top for nine weeks and Nelms when it finished. Phil, LeGarretBlunt and wisegoldfish had a week each at the start.|Ben came third on 8–6. Rosen outscored him by three points over the year and came seventh, on 5–9, with nothing to play for.|Then the playoffs opened with Ben beating wisegoldfish 108.52 to 88.04 and Miguel 115.02 to 111.02, the second of them without a defence. Tommy, fifth and 7–7, knocked out Nelms on the other side. In the final Ja’Marr Chase scored 50.1 and DK Metcalf 27.9. Tommy started Tyler Huntley at quarterback.',
[('Last in the table, first in the toilet','Fiely','Fiely finished tenth on 4–10, then won both his games in the bottom bracket. George finished ninth and lost both, which is how he became the league’s first toilet bowl champion.'),('The long way down','Nelms','Eleven wins, most points, top seed. He lost the semi-final to Tommy, then the third-place game to Miguel by 1.30, and came fourth.')]),
(2022,'Miguel','#8adbb0','The week off',
'Ben won eleven and took the top seed. Miguel and Tommy both won ten, and Miguel got the second bye because he had scored 94 more points. He used the weekend to score 126.54 in an empty stadium. It would have lost to Fiely, who made 160.06 that week and put Tommy out.|A week later Fiely made 108.96 and Miguel beat him. Rosen, who had needed all of his 148.22 to get past wisegoldfish, beat Ben by 34.|The final was decided by Austin Ekeler’s 30.1 and by Rosen’s bench. He had 43.7 points of Mike Evans sitting on it.',
[('The best team to win nothing','wisegoldfish','145.48 in the quarter-final, lost by 2.74. 155.34 the week after to win fifth place. Then wisegoldfish left the league, having presumably seen enough.'),('A hangover','Ben','Top seed, then two playoff defeats, the second with 51.02 points and no touchdowns.'),('44.44','George','The lowest score there has been, in week 12. He finished bottom of the table, but beat LeGarretBlunt when it counted and so avoided a second toilet bowl.')]),
(2023,'Nelms','#8fd3f0','Four places now',
'The league cut the playoffs from six teams to four. The first people it caught were Ben and Miguel, both 9–6. Miguel had been top of the table for the first three weeks. Ben had scored 45 points more than Nelms, who was top seed.|Rosen led for the next six weeks and Fiely for two after that. Nelms took over in week 12 and did not give it back.|In the final he had CeeDee Lamb with 32.7 and three players in their first or second season, Breece Hall, De’Von Achane and Bijan Robinson, with 53.9 between them.',
[('A photo finish at the bottom','George','George scored 1,075 points in fifteen games and Phil 1,116. Nobody else has ever finished a season under 1,300. George beat Phil in the toilet bowl, 70.24 to 58.44. It is still counted as a win.'),('One and fourteen','Phil','The one was against George.'),('The late run','Tommy','Sixth after twelve weeks, third after fourteen. He won eleven games and lost the semi-final by 21.')]),
(2024,'Ben','#ffcf33','The table that froze',
'From week 8 to week 15 the same four teams held the top four places, with Fiely, Ben and Phil swapping the first three and Nelms fourth. Aaron was fifth at the end of all eight of those weeks. He finished 8–7, one win behind.|Ben’s season turned on trades and on Josh Allen, who scored 51.88 in week 14 against Nelms. The semi-final against Phil was won by 0.16.|Nelms got to the final with his first-choice quarterback hurt and played Joe Flacco and Mason Rudolph. They were not the problem: they scored 28 between them. Ben’s side scored 150.72.',
[('One week late','Fiely','The top seed lost his semi-final with 140.92, then scored 168.68 in the third-place game. That was the best score of the entire playoffs.'),('Falling off','Rosen','Twice a finalist, then 3–12, then 61.30 in the toilet bowl.'),('Trades','Phil','Bought Derrick Henry in September and Joe Burrow in October. They gave him 542 points that season and no trophy until the next one.')]),
(2025,'Phil','#ff9fb5','Seven and eight',
'Ben was top of the table after each of the first twelve weeks. He won eleven regular-season games in a row across two seasons and scored 2,060 points, the most anyone has ever managed. Tommy took over for one week, then Ben took it back.|The champion was Phil, who lost more than he won. He took fourth place on points from Fiely, then beat Ben by 69.60.|In the final, Derrick Henry and Christian McCaffrey scored 71.7. The other seven scored 69.9. Bijan Robinson had 37.4 for Nelms, who lost by 1.76.',
[('Nearly','George','Tenth after two weeks. Fourth after week 13 and fourth after week 14. Then he lost to Aaron and finished sixth. Only Ben and Nelms scored more points than he did.'),('Wrong weekend','Tommy','155.36 in the third-place game. It would have won the final by nearly fourteen.'),('Welcome','O&#8217;Keefe','His first season ended in a toilet bowl that finished 60.44 to 49.64. Add the two scores together and they still lose the final.')]),
(2026,None,'#c3b4f5','Fifth',
'Nelms has the best regular-season record there has been, 13–2, and was out of the top two only once all year. Ben, Phil and Tommy follow him in. It is the same four as last year.|Phil has actually scored the most points, three more than Nelms.|George was fifth after weeks 7, 8, 9, 10 and 11. He was fourth after 12, fifth after 13, fourth after 14, and played Tommy in week 15 for the last place. He finished fifth.',
[('A quiet year','Rosen','No trades, no signings, no drops. Six wins, twice as many as the year before.'),('Two and thirteen','O&#8217;Keefe','Both wins came in consecutive weeks in October, over Miguel and Rosen.'),('The one-off','Miguel','175.42 against Aaron in week 14 is the best score of the season so far. Miguel finished seventh.')]),
]
def build():
    B=''
    for y,ch,bg,t,txt,bits in SS:
        N,r,w,pf,H=table(y); hl=ch or 'George'; pts=lambda o:' '.join(f'{(k+.5)/N*1000:.1f},{(p-.5)*34:.0f}' for k,p in enumerate(H[o]))
        svg=f'<svg viewBox="0 0 1000 340" preserveAspectRatio="none" aria-hidden="true">'+''.join(f'<polyline data-o="{ID[o]}" points="{pts(o)}"/>' for o in r)+'</svg>'
        cut=6 if y<2023 else 4
        btn=''.join(f'<li><button type="button" data-o="{ID[o]}" data-h="{ap(o)} after each week: {", ".join(map(str,H[o]))}." aria-pressed="{"true" if o==hl else "false"}"><b>{i+1}</b>{face(o)}<span>{ap(o)}</span><i>{w[o]}–{N-w[o]}</i><em>{pf[o]:,.0f}</em></button></li>' for i,o in enumerate(r))
        po=[g for g in PLAY if g[0]==y]; order=['Final','Semi-final','Quarter-final','Third-place game','Fifth-place game','Toilet bowl','Toilet third place','Toilet bracket']; po.sort(key=lambda g:order.index(g[6]))
        pl=''.join(f'<tr><td>{g[6]}</td><td><b>{ap(g[2])}</b> {g[4]:.2f}</td><td>{ap(g[3])} {g[5]:.2f}</td></tr>' for g in po)
        fin=''
        if str(y) in D['finals']:
            F=D['finals'][str(y)]; a,b=[g for g in po if g[6]=='Final'][0][2:4]
            col=lambda o:f'<table><thead><tr><th>{ap(o)}</th><th class="r">{sum(s for _,s in F[o]):.1f}</th></tr></thead><tbody>'+''.join(f'<tr><td>{n}</td><td class="r">{s:.1f}</td></tr>' for n,s in sorted(F[o],key=lambda x:-x[1]))+'</tbody></table>'
            fin=f'<details><summary>Line-ups in the final</summary><div class="cols" style="margin-top:18px">{col(a)}{col(b)}</div></details>'
        st=stk(ch,'win',f'{ch}, champion {y}',True) if ch else stk('George','sad','George, fifth')
        B+=f'''<section style="background:{bg}" id="y{y}"><div class="w"><p class="yr">{y}</p><div class="sn"><div class="st">{st}</div><div><h2>{t}</h2>{P(*txt.split("|"))}</div></div>
<h3 class="ch">League position, week by week</h3><div class="bump" role="group" aria-label="{y} league table. Choose a team to trace it."><div class="pl"><div class="wk"><span>Week 1</span><span>Week {N}</span></div>{svg}<span class="cut" style="top:{24+cut*34}px"></span></div><ol>{btn}</ol></div><p class="tr" aria-live="polite">{ap(hl)} after each week: {", ".join(map(str,H[hl]))}.</p>
<div class="facts">{"".join(f'<div>{face(o.replace("&#8217;",chr(39)))}<h3>{h}</h3><p>{x}</p></div>' for h,o,x in bits)}</div>
{f'<div class="po"><h3>The playoffs</h3><table><tbody>{pl}</tbody></table>{fin}</div>' if po else '<div class="po"><h3>Still to play</h3><p>Semi-finals: Nelms v Tommy and Ben v Phil. Toilet bracket: O’Keefe v Miguel and Aaron v Rosen.</p></div>'}</div></section>'''
    jump=''.join(f'<a class="btn" href="#y{s[0]}">{s[0]}</a>' for s in SS)
    body=f'<section style="padding-bottom:clamp(40px,5vw,64px)"><div class="w"><h1>Seasons</h1><p class="lead">Six years, one at a time. In each chart the line is a team’s place in the table after every week. Tap a name to follow a different one. The dashed line is the playoff cut.</p><div class="jmp">{jump}</div></div></section>{B}'
    js='''<script>document.querySelectorAll('.bump').forEach(b=>{const go=o=>b.querySelectorAll('polyline').forEach(l=>{const on=l.dataset.o===o;l.classList.toggle('on',on);if(on)l.parentNode.append(l)});go(b.querySelector('[aria-pressed=true]').dataset.o);b.onclick=e=>{const t=e.target.closest('button');if(!t)return;b.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===t));go(t.dataset.o);b.nextElementSibling.textContent=t.dataset.h}})</script>'''
    extra='''.jmp{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}.jmp .btn{text-decoration:none;font-weight:800}
.yr{font:900 clamp(92px,21vw,270px)/.78 Anybody,sans-serif;font-stretch:130%;margin:0 0 .28em -.03em;letter-spacing:-.03em}
.sn{display:grid;gap:28px 48px}.sn .st{max-width:250px}.sn h2{margin-bottom:.5em}@media(min-width:820px){.sn{grid-template-columns:250px minmax(0,1fr)}}
.ch{margin:52px 0 8px}.bump{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 10px;max-width:1040px}.pl{position:relative}.pl svg{display:block;width:100%;height:340px;overflow:visible}.wk{display:flex;justify-content:space-between;font-size:14px;font-weight:700;height:24px}
.pl polyline{fill:none;stroke:#1b1a22;stroke-opacity:.26;stroke-width:2.5;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}.pl .on{stroke-opacity:1;stroke-width:7}.pl .cut{position:absolute;left:0;right:0;border-top:2px dashed #1b1a22}
.bump ol{list-style:none;margin:24px 0 0;padding:0}.bump li{height:34px}.bump button{display:grid;grid-template-columns:22px 28px 118px 46px 50px;gap:7px;align-items:center;height:34px;width:100%;background:none;border:0;border-radius:8px;padding:0 8px;cursor:pointer;text-align:left;font-size:16px;font-weight:600;color:var(--ink)}.bump .face{--s:28px;border-width:0}.bump i,.bump em{font-style:normal;text-align:right;font-variant-numeric:tabular-nums}.bump button[aria-pressed=true]{background:var(--ink);color:#fff}
.tr{font-weight:700;margin:16px 0 0}.po{margin-top:46px;max-width:900px}details{margin-top:20px}summary{font-weight:800;cursor:pointer;padding:10px 0;font-size:18px}.po .cols{gap:28px}
@media(max-width:640px){.bump button{grid-template-columns:19px 28px 40px;padding:0 5px}.bump button span:not(.face),.bump em{display:none}.po td:first-child{width:34%}.pl .on{stroke-width:6}}'''
    page('seasons.html','Seasons','Each season of the league: the table week by week, the playoffs, and who it happened to.',body,js,extra)
