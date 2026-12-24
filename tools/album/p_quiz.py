from base import *
# question, right answer, wrong answers, what to say afterwards, who appears
Q=[
('What is the highest score in league history?','227.26',['202.34','215.94','241.08'],'Rosen, week 8 of 2022, against Fiely. He left 31.8 on the bench.','Rosen'),
('Who has the lowest score?','George, 44.44',['Phil, 45.34','Rosen, 53.04','O’Keefe, 54.50'],'Week 12 of 2022. Three of his starters did not play. Phil’s 45.34 is second.','George'),
('Whose roster has Tim Tebow been on since August 2021?','George',['Tommy','Rosen','Phil'],'He was signed one hour and 47 minutes after the startup draft ended. He has never played.','George'),
('Phil won the title in 2025. What was his regular-season record?','7–8',['12–3','10–5','9–6'],'He is the only champion with a losing record. He got in ahead of Fiely on points.','Phil'),
('What is Nelms’s regular-season record against Phil?','9–0',['7–2','6–3','5–4'],'Phil’s one win over him was the 2025 final.','Nelms'),
('Which two contest the Ed Bowl?','Nelms and Rosen',['Fiely and O’Keefe','Ben and Phil','Aaron and George'],'Nelms leads 7–3 and won the 2023 final between them.','Rosen'),
('What is the score in the Tom Bowl?','Fiely 4, O’Keefe 0',['Fiely 3, O’Keefe 1','Two each','O’Keefe 4, Fiely 0'],'The closest was 117.62 to 103.00, this year.','Fiely'),
('By how much did Ben beat Phil in the 2024 semi-final?','0.16',['1.76','6.82','16.00'],'133.44 to 133.28. Phil had Bryce Young on the bench with 27.1. Ben then won the title.','Ben'),
('How many of the league’s 109 trades has Tommy been part of?','52',['26','33','41'],'Miguel and Fiely are next, on 33 each.','Tommy'),
('How many trades did Rosen make in 2026?','None',['One','Three','Six'],'And no waivers, and no drops. He won twice as many games as the year before.','Rosen'),
('What did Aaron score with five Chicago Bears in his line-up?','68.00 and 71.12',['101.30 and 96.48','124.10 and 88.06','He has never done it'],'He did it twice.','Aaron'),
('How many different players has Ben started in six years?','40',['88','61','112'],'Fiely has started 88.','Ben'),
('What did George get for Drake Maye on the day he drafted him?','Xavier Worthy and a second',['Bo Nix and Ashton Jeanty','Two firsts','Joe Burrow'],'In 2026 he bought Maye back, and the price was Nix and Jeanty.','George'),
('What did O’Keefe ask for when he swapped pick 2 for George’s pick 3?','Nothing',['A second-round pick','Travis Hunter','Waiver money'],'It was his first act as a manager.',"O'Keefe"),
('What did Puka Nacua cost Miguel?','$0',['$101','A first','$41'],'Six days before Nacua’s first game. 767 points and counting.','Miguel'),
('Who was the only other bidder when George paid $101 for Travis Hunter?','Tommy, with $1',['Miguel, with $100','O’Keefe, with $42','Phil, with $99'],'So $2 would have done it.','George'),
('Which retired quarterback did Tommy draft in 2021?','Andrew Luck',['Tony Romo','Philip Rivers','Eli Manning'],'Pick 254. He had retired two years earlier. Tommy kept him until Boxing Day.','Tommy'),
('Nelms used pick 36 of the 2024 rookie draft on which sport’s international?','Rugby',['Australian rules','Handball','Rowing'],'Louis Rees-Zammit, of Wales.','Nelms'),
('What is George’s record in week 11, deadline week?','0–6',['6–0','3–3','1–5'],'','George'),
('Which manager’s old players have scored the most points against him?','Tommy',['Ben','Miguel','Aaron'],'1,113 points, by men he used to own.','Tommy'),
('How much did Miguel bid to beat Nelms’s $100 for Diontae Johnson?','$101',['$150','$99','$110'],'He had $99. He sold a fourth-round pick that morning for the other $2.','Miguel'),
('Who won the first championship?','Ben',['Miguel','Nelms','Tommy'],'In 2021, 162.30 to 112.86 over Tommy. Ja’Marr Chase scored 50.1.','Ben'),
('Who is the only manager with two titles?','Ben',['Nelms','Phil','Miguel'],'2021 and 2024.','Ben'),
('What happened when Aaron and George met in week 1 of 2023?','67.56 to 57.98',['A tie','Both passed 150','Aaron won by 0.06'],'George won. It is still the lowest-scoring regular-season game there has been.','Aaron'),
('Which player has scored the most points for one manager?','Josh Allen, for Ben',['Jalen Hurts, for Nelms','Justin Herbert, for Miguel','Patrick Mahomes, for Tommy'],'2,226 from 94 starts.','Ben'),
('How many Detroit Lions has Fiely started at once?','Five',['Three','Four','Seven'],'He won every time he did it.','Fiely'),
('How many players has Rosen started who did not play that day?','34',['4','12','19'],'George is second with 19. Tommy has done it once.','Rosen'),
('What did Phil do with Jauan Jennings after paying $100 for him?','Cut him eleven days later',['Started him in a final','Traded him for a first','Named his team after him'],'Ben then picked him up for nothing.','Phil'),
('What did LeGarretBlunt’s $85 signing, Joe Flacco, score for LeGarretBlunt?','He never started',['41.3','2.3','186'],'He was on the bench for more than a year.','LeGarretBlunt'),
('In the league where nobody ever traded, who goes 15–0 in 2026?','Rosen',['Nelms','Ben','Miguel'],'With Love, McCaffrey, Cousins and Henry. He traded away the last three.','Rosen'),
('How many different managers have had Ty Johnson, who has scored no points for any of them?','Six',['Two','Three','Nine'],'He has had one start and scored 0.0.','Aaron'),
('How many playoff places are there?','Four',['Six','Five','Eight'],'It was six until 2022. George has since finished sixth and fifth.','George'),
]
WHO=[
('It is Tuesday morning and your quarterback is out for the season. You…',[('Ring everyone. By lunch you have a new quarterback and have sold his backup twice','tommy'),('Check who is on waivers at 2am','nelms'),('Do nothing. It usually works out','ben'),('Start him anyway','rosen'),('Buy a different injured quarterback','george')]),
('Someone offers you a star for two first-round picks.',[('Picks? Mine? No','miguel'),('Yes. The future is for people who lose','aaron'),('What have you got in blue and silver?','fiely'),('Yes, and in October sell him for three','phil'),('Offer them half and a watch','tommy')]),
('Pick a week.',[('The one with the deadline in it','george'),('Week 17','ben'),('Any week I am playing Phil','nelms'),('Next year','miguel'),('The one where I scored 227','rosen')]),
('How do you feel about the team you support?',[('I have started five of them at once and won','fiely'),('I have started five of them at once and lost','aaron'),('Sentiment has no place in business','tommy'),('I would sell the lot of them by week 6','phil'),('I have only just got here',"okeefe")]),
('Your rival proposes a swap that is clearly better for you.',[('Accept before he reads it back','george'),('Suspicious. Decline','ben'),('Oh. That is what I have been doing to other people',"okeefe"),('Accept, then trade it on this afternoon','tommy'),('I will look at it when I log in, in spring','rosen')]),
('What will they say about you?',[('Champion with a losing record','phil'),('He had seven first-round picks coming','miguel'),('He turned up with a hockey stick',"okeefe"),('He never lost to the man in the final, except in the final','nelms'),('He beats Fiely, and nobody knows why',"aaron")]),
]
RES={'phil':'You will strip a team to the studs in October and win it all two years later, or not. Either way there will be a poll about it.','nelms':'You win a lot, quietly, at hours when nobody else is up. Then you lose the final by 1.76.','ben':'You drafted well in 2021 and have seen no reason to touch it. Everyone finds this very annoying.','tommy':'You have made 52 trades and regret none. One or two were good.','rosen':'You know ball. You have not checked whether it is being played this week.','fiely':'You would start the Lions’ kit man if he were eligible.','okeefe':'You have arrived, you are enthusiastic, and you have a stick.','aaron':'You believe in the Bears. The Bears have been informed.','miguel':'You hold every pick until 2029 and are looking forward to using one.','george':'You are fifth.'}
def build():
    q=json.dumps([[a,b,c,d,ID[w]] for a,b,c,d,w in Q],ensure_ascii=False)
    wh=json.dumps(WHO,ensure_ascii=False); nm=json.dumps({v:[k.replace("'","’"),COL[v],RES.get(v,'')] for k,v in ID.items()},ensure_ascii=False)
    body=f'''<section><div class="w"><h1>Quiz</h1><p class="lead">Ten questions from a pool of {len(Q)}. The answers are all somewhere in this album.</p><div id="qz" class="card"><p>The quiz needs JavaScript, which is off in this browser. The rest of the album works without it.</p></div></div></section>
<section style="background:#a9b9ff"><div class="w"><h2>Which leaguemate are you?</h2><p class="lead">Six questions. There are no good answers.</p><div id="wh" class="card"></div></div></section>'''
    js='<script>(()=>{const Q='+q+',W='+wh+',N='+nm+''';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const stk=(o,m,cap)=>{const f=el('figure','stk');f.style.setProperty('--c',N[o][1]);const d=el('div','f'),i=new Image(480,576);i.src=`img/${o}${m&&!/wise|blunt/.test(o)?'_'+m:''}.webp`;i.alt='';d.append(i);f.append(d,el('figcaption','',cap||N[o][0]));return f};
const show=(box,first,...k)=>{box.replaceChildren(...k);if(!first){const h=box.querySelector('h3');h.tabIndex=-1;h.focus({preventScroll:true});const y=box.getBoundingClientRect().top;if(y<0)box.scrollIntoView({block:'start'})}};
const btns=(L,fn)=>{const u=el('div','ans');for(const[t,v]of L){const b=el('button','',t);b.type='button';b.onclick=()=>fn(b,v,u);u.append(b)}return u};
const qz=document.getElementById('qz');function quiz(first){const S=mix(Q).slice(0,10);let n=0,sc=0;(function ask(f){const[q,a,w,why,o]=S[n];const side=el('div','sd2'),main=el('div','mn');side.append(stk(o,''));const next=el('div','aft');next.setAttribute('aria-live','polite');
main.append(el('p','cnt',`${n+1} of 10, ${sc} right`),el('h3','',q),btns(mix([[a,1],...w.map(x=>[x,0])]),(b,v,u)=>{if(u.dataset.d)return;u.dataset.d=1;[...u.children].forEach(x=>{x.setAttribute('aria-disabled','true');if(x.textContent===a)x.classList.add('ok');else if(x===b)x.classList.add('no')});sc+=v;n++;side.replaceChildren(stk(o,v?'win':'sad'));
next.append(el('p','',(v?'Right. ':`No, it was ${a}. `)+why));const g=el('button','btn',n<10?'Next question':'See your score');g.type='button';g.onclick=()=>n<10?ask():end();next.append(g);main.querySelector('.cnt').textContent=`${n} of 10, ${sc} right`}),next);show(qz,f,side,main)})(first);
function end(){const r=sc>9?['nelms','win','Ten out of ten. You were up all night, weren’t you.']:sc>7?['ben','win','Very good. Ben would be proud, if he had looked.']:sc>5?['phil','win','Better than half. That has won a title before.']:sc===5?['george','','Fifth. I mean five.']:sc>2?['rosen','sad','You started some answers that were not playing.']:['okeefe','sad','Toilet bowl. Bring a stick.'];
const side=el('div','sd2'),main=el('div','mn');side.append(stk(r[0],r[1]));const b=el('button','btn','Ten more');b.type='button';b.onclick=()=>quiz();main.append(el('p','big',sc+'/10'),el('h3','',r[2]),b);show(qz,0,side,main)}}quiz(1);
const wh=document.getElementById('wh');function who(first){let n=0;const T={};(function ask(f){const[q,L]=W[n],m=el('div','mn');m.append(el('p','cnt',`${n+1} of ${W.length}`),el('h3','',q),btns(L,(b,v)=>{T[v]=(T[v]||0)+1;T.last=v;n++;n<W.length?ask():end()}));show(wh,f,m)})(first);
function end(){const l=T.last;delete T.last;const mx=Math.max(...Object.values(T)),c=Object.keys(T).filter(k=>T[k]===mx),o=c.includes(l)&&mx>1?l:c[Math.random()*c.length|0];const s=el('div','sd2'),m=el('div','mn');s.append(stk(o,'win'));const b=el('button','btn','Try to be somebody else');b.type='button';b.onclick=()=>who();const a=el('a','',`Read ${N[o][0]}’s page`);a.href='managers.html#'+o;const p=el('p');p.append(a);m.append(el('h3','huge',`You are ${N[o][0]}`),el('p','',N[o][2]),p,b);show(wh,0,s,m)}}who(1)})();</script>'''
    extra='''.card{background:#fff;border-radius:16px;padding:clamp(18px,4vw,40px);margin-top:30px;display:grid;gap:22px 40px;scroll-margin-top:12px;align-content:start}.card h3{font-size:clamp(24px,3.4vw,38px);margin-bottom:.6em}.card h3:focus{outline:none}.cnt{font-weight:800;margin:0 0 8px}
.sd2 .stk{max-width:220px}.sd2 figcaption{font-weight:800}@media(min-width:760px){.card:has(.sd2){grid-template-columns:220px minmax(0,1fr)}}@media(max-width:759px){.sd2 .stk{width:112px}}
.ans{display:grid;gap:10px}.ans button{font:700 18px/1.3 Figtree,sans-serif;text-align:left;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:12px;padding:13px 16px;cursor:pointer;min-height:52px}.ans button:hover{background:#f1eff6}.ans button[aria-disabled=true]{cursor:default;opacity:.55}.ans .ok{background:#8adbb0!important;opacity:1!important}.ans .ok::after{content:" ✓"}.ans .no{background:#ffb3bd!important;opacity:1!important}.ans .no::after{content:" ✗"}
.aft{margin-top:18px}.aft p{font-size:19px}.big{font:900 clamp(70px,12vw,130px)/.85 Anybody,sans-serif;margin:0 0 18px}.card .huge{font-size:clamp(36px,7vw,74px)}'''
    page('quiz.html','Quiz','Ten questions on six years of Dynasty Warriors, and a personality test nobody passes.',body,js,extra)
