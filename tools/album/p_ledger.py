from base import *
import re
ap=lambda x:x.replace("'","’")
def item(v):
    if v[0]=='p':
        n,s,p,live,wk=v[1],v[3],v[4],v[5],v[6]
        t=f'<b>{ap(n)}</b> '+(f'{p} in {s} start{"s" if s!=1 else ""}' if s else 'never started')
        return t+(', still there' if live else '')
    if v[0]=='$': return f'<b>${v[1]}</b> of waiver money'
    y,r,o=v[1],v[2],v[3]
    if v[4] is None: return f'<b>{y} {r}</b> ({ap(o)}’s), to come'
    who,pk,by,s,p=v[4],v[5],v[6],v[7],v[8]
    return f'<b>{y} {r}</b> ({ap(o)}’s): pick {pk}, {ap(who)}, drafted by {ap(by)}, '+(f'{p} in {s} start{"s" if s!=1 else ""}' if s else 'never started')
def build():
    L='';cy=None
    for n,d,y,S in reversed(D['trades']):
        yr=d[-4:]
        if yr!=cy: L+=f'<h2 class="ly" data-y="{yr}">{yr}</h2>'; cy=yr
        sides=''.join(f'<div class="sd">{face(o)}<div><h3>{ap(o)} got</h3><ul>{"".join(f"<li>{item(v)}</li>" for v in sorted(vs,key=lambda v:"pk$".index(v[0])))}</ul></div></div>' for o,vs in S.items())
        L+=f'<article class="tr" data-m="{" ".join(ID[o] for o in S)}" data-y="{yr}"><p class="d"><b>No. {n}</b><br>{d}</p><div class="ss">{sides}</div></article>'
    btn='<button type="button" class="t" data-o="" aria-pressed="true">Everyone</button>'+''.join(f'<button type="button" data-o="{ID[o]}" aria-pressed="false">{face(o)}{ap(o)}</button>' for o in ALL)
    body=f'''<section style="padding-bottom:20px"><div class="w"><h1>Every trade</h1><p class="lead">All 109, newest first. The numbers are points and starts for the manager who received the player, until he left. For draft picks they are for whoever ended up making the pick.</p><div class="pick" role="group" aria-label="Show trades by">{btn}</div><p class="res" id="cnt" aria-live="polite">109 trades</p></div></section><section class="paper" style="padding-top:10px"><div class="w" id="led">{L}</div></section>'''
    js='''<script>(()=>{let on=[];const B=[...document.querySelectorAll('.pick button')],T=[...document.querySelectorAll('.tr')],H=[...document.querySelectorAll('.ly')],C=document.getElementById('cnt');
document.querySelector('.pick').onclick=e=>{const b=e.target.closest('button');if(!b)return;const o=b.dataset.o;on=!o?[]:on.includes(o)?on.filter(x=>x!==o):[...on,o].slice(-2);let n=0;const ys=new Set;
B.forEach(x=>x.setAttribute('aria-pressed',x.dataset.o?on.includes(x.dataset.o):!on.length));T.forEach(t=>{const m=t.dataset.m.split(' '),s=on.every(x=>m.includes(x));t.hidden=!s;if(s){n++;ys.add(t.dataset.y)}});H.forEach(h=>h.hidden=!ys.has(h.dataset.y));
const nm=on.map(x=>B.find(b=>b.dataset.o===x).textContent);C.textContent=n?`${n} trade${n===1?'':'s'}`+(nm.length===2?` between ${nm[0]} and ${nm[1]}`:nm.length?` involving ${nm[0]}. Pick a second name to see their deals together.`:''):`${nm[0]} and ${nm[1]} have never traded.`}})();</script>'''
    extra='''.ly{margin:52px 0 14px;font-stretch:84%}.tr{display:grid;gap:12px 30px;padding:22px 0;border-top:3px solid var(--ink)}.tr[hidden],.ly[hidden]{display:none}.tr .d{line-height:1.35}.ss{display:grid;gap:18px 34px;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))}.sd{display:flex;gap:14px;align-items:flex-start}.sd h3{font:800 18px/1.3 Figtree,sans-serif;font-stretch:100%}.sd ul{list-style:none;margin:2px 0 0;padding:0}.sd li{padding:2px 0}.sd .face{--s:52px}
@media(min-width:820px){.tr{grid-template-columns:130px minmax(0,1fr)}}'''
    page('ledger.html','Every trade','All 109 trades in the league’s history, with what each piece went on to do.',body,js,extra)
