from base import *
def tie(a,b,ra,rb,n): return f'<div class="tie">{med(a,"",None)}<div><p class="gt">{ra} against {rb}</p><p>{n}</p></div>{med(b,"",None)}</div>'
body=f'''<style>.tie{{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:clamp(12px,3vw,34px);align-items:center;text-align:center;--s:clamp(92px,17vw,180px);margin-bottom:26px}}.tie p{{margin:0 auto}}.tri{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;text-align:center}}.tri .med{{margin:0 auto 10px}}.tri p{{margin:0 auto}}@media(max-width:600px){{.tie .gt{{font-size:23px}}.tri{{gap:12px}}.tri p{{font-size:16px;line-height:1.35}}.tri .med{{--s:92px}}}}</style>
<h1>This weekend</h1><p class="lead">Written on Christmas Day, with only Thursday’s game played. Miguel leads Ben by 4.2 points to nothing, all of it from his kicker.</p>
{sec('Nelms v Phil',tie('Nelms','Phil','12–3','9–6','First plays fourth.')+two([
('5–4','Phil has the edge','He has won five of their nine. The last was in week 9 this season, 166.22 to 122.86, and he did it with nobody in his defence slot. The Chiefs were on his bench with 22.5.'),
('6','What Nelms has done since','Won six in a row, scoring more than 165 in five of them. Jahmyr Gibbs averages 27.2 a start for him. Keeping Gibbs cost him his first-round pick.'),
('2024','They have been here before','Same round, two years ago. Nelms won 186.66 to 157.66 and went on to take the title. Phil had 190.60 available if he had picked the right men.'),
('$50','Phil’s last throw','Last week he spent half his year’s money on Sean Tucker, forty-three dollars more than the next bid. Tucker went straight into the team and scored 21.3.')]))}
{sec('Miguel v Ben',tie('Miguel','Ben','12–3','9–6','Second plays third.')+two([
('4th','Playoff meeting','Ben won the 2020 semi-final and then the cup. Miguel won the 2021 final. Miguel won the 2022 semi-final. A win for Ben would level it at two each.'),
('10–2','Miguel’s form in this fixture','Since week 12 of 2021 he has lost to Ben twice in twelve tries. This year he won 168.02 to 98.78 in week 6 and then, last week, 159.86 to 114.46.'),
('0','Dollars bid by Ben','He has not spent anything on waivers for two seasons and has made six moves all year. He drafted Chuba Hubbard in the eleventh round, got 287.9 points for it, and left well alone.'),
('82','Games without a stinker','Miguel has scored at least 100 in every regular-season game since week 9 of 2021. It is the kind of record that ends in a semi-final.')]))}
{sec('Rock, paper, scissors','<div class="tri">'+''.join(f'<div>{med(a,"win")}<p><b>beats {b}</b><br>{r}</p></div>' for a,b,r in [('Miguel','Ben','10–5'),('Ben','Phil','8–3'),('Phil','Miguel','10–5, and the last six in a row')])+'</div><p style="margin:28px auto 0;text-align:center">Three of the four have a favourite victim among the other three, and it goes round in a circle. Nelms is outside it. He is 5–4 against Ben, 4–5 against Phil and 4–6 against Miguel.</p>')}
{sec('What is at stake',two([
('','A third for Miguel','He is the only one with two titles. He has reached the last four in seven of the nine seasons, which is more than anyone else.'),
('','All four have won it','Miguel in 2018 and 2021, Phil in 2019, Ben in 2020, Nelms in 2024. There has never been a last four made up entirely of former champions.'),
('','The top seed’s problem','The team that finishes first has won the title twice in eight years: Ben in 2020 and George in 2025. Rosen has finished first twice and lost both semi-finals.'),
('','Two leagues, one weekend','Nelms, Ben and Phil are in the dynasty semi-finals this weekend as well. Nobody has ever won both leagues in the same year.')]))}'''
page('semis.html','This weekend','Nelms v Phil and Miguel v Ben: the 2026 semi-finals of the redraft league.',body)
