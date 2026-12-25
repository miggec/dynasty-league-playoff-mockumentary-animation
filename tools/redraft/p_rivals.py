from base import *
G=[g for g in D['games'] if g[2] in CUR and g[4] in CUR]; M={(a,b):[0,0] for a in CUR for b in CUR if a!=b}
for y,w,a,s,b,t in G: M[a,b][s<t]+=1; M[b,a][s>t]+=1
print({a:{b:tuple(M[a,b]) for b in CUR if b!=a} for a in CUR})
def cell(a,b):
    if a==b: return '<td class="x"></td>'
    w,l=M[a,b]; d=w-l; return f'<td class="{"u2" if d>=5 else "u" if d>0 else "d2" if d<=-5 else "d" if d<0 else ""}">{w}–{l}</td>'
mx='<div class="scroll" tabindex="0" role="region" aria-label="Every head-to-head record"><table class="mx"><thead><tr><th></th>'+''.join(f'<th>{nm(b)}</th>' for b in CUR)+'</tr></thead><tbody>'+''.join(f'<tr><th>{nm(a)}</th>{"".join(cell(a,b) for b in CUR)}</tr>' for a in CUR)+'</tbody></table></div>'
opt=lambda d:''.join(f'<option value="{i}"{" selected" if c==d else ""}>{nm(c)}</option>' for i,c in enumerate(CUR))
def z(s): return '' if s else ''
body=f'''<style>.mx{{min-width:860px;text-align:center;font-weight:700}}.mx th{{text-align:center;padding:6px}}.mx tbody th{{text-align:left;border-bottom:1px solid var(--ink)}}.mx td{{padding:10px 4px;border:1px solid var(--ink)}}.mx .x{{background:var(--ink)}}.mx .u2{{background:#17417a;color:#fff}}.mx .u{{background:#8db7ea}}.mx .d{{background:#f3c3b4}}.mx .d2{{background:#a3271a;color:#fff}}
.pk{{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:16px;align-items:center;text-align:center}}.pk select{{font:400 27px/1 var(--thin);padding:10px;width:100%;max-width:200px;border:3px solid var(--ink);border-radius:0;background:#fff;color:var(--ink);min-height:48px}}.pk .med{{--s:min(100%,170px);margin:0 auto 12px}}.pk .med figcaption{{display:none}}#sc{{font:400 clamp(40px,9vw,90px)/1 var(--fat)}}#hist{{max-width:640px;margin:26px auto 0}}@media(max-width:600px){{.pk{{grid-template-columns:repeat(2,minmax(0,1fr))}}#sc{{order:-1;grid-column:1/-1;margin:0}}}}</style>
<h1>Rivals</h1><p class="lead">Everyone against everyone, playoffs and consolation games included.</p>
<section id="pick" hidden><h2>Pick two</h2><div class="pk" aria-live="polite"><div>{med('Miguel').replace('<img','<img id="ia"')}<select id="a" aria-label="First manager">{opt('Miguel')}</select></div><p id="sc" class="red"></p><div>{med('Aaron').replace('<img','<img id="ib"')}<select id="b" aria-label="Second manager">{opt('Aaron')}</select></div></div><div id="hist"></div></section>
{sec('The ones that matter',
act([('Miguel','win'),('Aaron','sad')],'Twelve in a row','Aaron won three of the first five. On Christmas Day 2020 Alvin Kamara scored six touchdowns for Miguel, and Aaron has not beaten him since.|It is 14–3 now. Three of the twelve were by less than five points. They have also traded with each other four times, all of them before 2024.','The last time Aaron beat Miguel, Tom Brady was in his first season at Tampa Bay.')+
act([('Phil','win'),('Miguel','sad')],'The commissioner’s problem','Miguel finishes above nearly everyone and loses to Phil. It is 10–5, and the last six have all gone the same way.|Phil beat him in week 7 this year, one of only three games Miguel lost.','They can only meet in the final now.')+
act([('Miguel','win'),('Ben','')],'The one with the cups in it','Three playoff meetings so far. Ben won the 2020 semi-final and Miguel won the 2021 final and the 2022 semi-final. The fourth is <a href="semis.html">this weekend</a>.','Miguel leads 10–5, having lost the first three.')+
act([('Rosen','win'),('Nelms','')],'The Ed Bowl','In the dynasty league Nelms has the better of this. Here Rosen leads 5–3, having won five of the first six.','Nelms has won the last two. Rosen has not touched his team in the second one, so it may not count for much.')+
act([('Aaron',''),('George','')],'The teabag derby','The two men with the long-standing bet have played nineteen times. No pair has played more. Aaron leads 11–8.|They met in the 2019 semi-final and Aaron won, 133.58 to 113.96.','George won both meetings this year.')+
act([("O'Keefe",'win'),('Rosen','sad')],'No contest','O’Keefe leads 13–5. The one that hurt was the 2018 semi-final, when Rosen was top seed, had won the table by 245 points and lost by 10.18.','Rosen’s consolation is that he does nearly the same to Aaron.'))}
{sec('The full grid',mx+'<p style="margin-top:14px">Read along the row. Blue is a winning record and red a losing one. The dark squares are five or more games clear.</p>')}'''
js='<script>const N='+json.dumps([nm(c) for c in CUR],ensure_ascii=False)+',I='+json.dumps([ID[c] for c in CUR])+',C='+json.dumps([COL[ID[c]] for c in CUR])+',G='+json.dumps([[y,w,CUR.index(a),s,CUR.index(b),t] for y,w,a,s,b,t in G],separators=(',',':'))+''';
const $=i=>document.getElementById(i),A=$('a'),B=$('b');$('pick').hidden=false;
function go(e){let a=+A.value,b=+B.value;if(a===b){b=(a+1)%10;if(e&&e.target===B){a=b;b=+B.value;A.value=a}else B.value=b}
const g=G.filter(x=>x[2]===a&&x[4]===b||x[2]===b&&x[4]===a).map(x=>x[2]===a?[x[0],x[1],x[3],x[5]]:[x[0],x[1],x[5],x[3]]),w=g.filter(x=>x[2]>x[3]).length,l=g.length-w,m=w>l?['_win','_sad']:l>w?['_sad','_win']:['',''];
[['ia',a,m[0]],['ib',b,m[1]]].forEach(([i,k,s])=>{$(i).src=`img/${I[k]}${s}.webp`;$(i).parentNode.style.setProperty('--c',C[k])});$('sc').textContent=w+'–'+l;
$('hist').innerHTML='<table><thead><tr><th>When</th><th class="n">'+N[a]+'</th><th class="n">'+N[b]+'</th><th>Won by</th></tr></thead><tbody>'+g.reverse().map(x=>`<tr><td>Week ${x[1]}, ${x[0]}</td><td class="n">${x[2].toFixed(2)}</td><td class="n">${x[3].toFixed(2)}</td><td>${x[2]>x[3]?N[a]:N[b]}</td></tr>`).join('')+'</tbody></table>'}
A.onchange=B.onchange=go;go()</script>'''
page('rivals.html','Rivals','Every head-to-head record in the redraft league, with a picker.',body,js)
