from base import *
def S(l,r,date,title,got,txt,res,flip=False,lm='win',rm='sad',ln=None,rn=None):
    """one trade: two stickers, what each side got, the story"""
    ap=lambda x:x.replace("'","’")
    sw=f'<div class="swap"><div><dl><dt>{ap(l)} got</dt><dd>{got[0]}</dd></dl></div><div><dl><dt>{ap(r)} got</dt><dd>{got[1]}</dd></dl></div></div>'
    return f'<article class="story{" flip" if flip else ""}"><div class="who">{stk(l,lm,ap(l))}{stk(r,rm,ap(r))}</div><div><p class="date">{date}</p><h3>{title}</h3>{sw}{P(*txt.split("|"))}<p class="res">{res}</p></div></article>'
WIN=[
S('Phil','Rosen','7 September 2024','A king for a second-round pick',('Derrick Henry','2025 2nd (Tre’ Harris)'),
'Henry was thirty and had just moved to Baltimore. Rosen had made the last two finals with him and decided the end was near. Phil had just spent two years at the bottom of the table gathering young players, had finally got a team worth adding to, and wanted somebody who would score now.|Henry gave him 284 points that season and 255 in the next. In the 2025 final he scored 45.6. Phil won by 1.76. Rosen used the pick on Tre’ Harris, who has 11 points.',
'728 points for Phil so far, and the trophy. If you only remember one trade, it is this one.'),
S('Phil','Rosen','13 November 2024','He went back for the other one',('Christian McCaffrey, Matthew Stafford, a 2025 3rd','Two 2025 1sts (Quinshon Judkins, Tetairoa McMillan)'),
'Ten weeks later Phil was 8–2 and Rosen was 3–7. Contender and rebuilder, a fair basis for a deal. Phil paid two first-round picks for a back who had only just returned from injury.|It did nothing for 2024. McCaffrey got hurt again and Phil lost the semi-final by 0.16 with Stafford scoring 7.0. The second year was another matter. McCaffrey and Stafford scored 517 for him in 2025. McCaffrey had 29.6 in the semi and 26.1 in the final.|Rosen did all right too. Judkins and McMillan have 564 between them. He has also finished last twice.',
'Rosen’s old backfield scored 71.7 points in the 2025 final, for somebody else.',True),
S('Ben','Tommy','12 October 2024','The sixteen-hundredths trade',('Jonathan Taylor, a 2025 4th','Nick Chubb, a 2025 1st (Tyler Warren)'),
'Tommy was 1–4 and selling. Ben was doing well and had a very late first-round pick, which is the kind you can afford to lose. Taylor was hurt that week.|He was better by December. In the semi-final against Phil he scored 39.8 and Ben won 133.44 to 133.28. The best alternative on Ben’s bench had 8.8. A week later Taylor added 26.6 and Ben was champion.|Taylor has now played for Nelms, Fiely, Tommy and Ben. Fiely started him six times and lost five of them.',
'One title, by a margin worth four yards of passing.'),
S('Miguel','Phil','18 August to 2 November 2022','How to buy a championship in eleven weeks',('Geno Smith, Tyreek Hill, a 2023 3rd','2023 and 2024 1sts, a 2023 2nd'),
'Three trades, one idea. In August Miguel took Kamara and a first-round pick from George for Mike Williams and A.J. Dillon. In October he sent Phil a second for Geno Smith. In November he gave him two firsts for Hill.|Miguel was one of the best teams in the league and knew it. Phil was selling and priced to clear. All three started both playoff games, contributing 43.5 in the semi and 38.3 in the final, and Miguel beat Rosen by 14.98.|The two firsts became Michael Mayer, who has never started for anyone here, and Ladd McConkey, whom Miguel later bought.',
'He has not made the playoffs since. He has a great many draft picks.',True),
S('Miguel','Rosen','13 September 2023','Two emperors',('Drake London','Jimmy Garoppolo, plus a swap of 3rd-round picks'),
'Rosen had made the final the year before, was heading for another, and wanted a second quarterback. Miguel had Garoppolo, freshly installed as the starter in Las Vegas, and had named his whole team Emperor Jimmu Garoppolo in his honour.|He sold the emperor. Garoppolo started one game for Rosen, scored 9.9, and was replaced by his real-life employer within two months. He remains on Rosen’s roster. London was 22. Rosen had drafted him third overall a year earlier. He has given Miguel 492 points in 39 starts.',
'492 points to 9.9, and the swap of third-rounders changed nothing.'),
S('Fiely','Miguel','8 August 2023','The other half of the draft’s best pick',('Alvin Kamara, 2023 1st (Jahmyr Gibbs)','Tee Higgins, 2023 1st (Jaxon Smith-Njigba)'),
'This pick had belonged to George. Miguel had picked it up along with Kamara a year earlier, and it had ripened into second overall. Fiely wanted it for one reason: he supports the Lions, and the Lions had just drafted a running back.|Gibbs has scored 1,157 for him in 59 starts. In 2026 alone he has 352, and three of Fiely’s seven wins would have been defeats with the next man up.|Miguel got a good receiver in Higgins, and a pick worth Smith-Njigba. He sold that one the next day. See below.',
'Kamara threw in another 479 points. Fiely went from sixth to fourth to first.',True),
S('Nelms','Fiely','18 June 2022','Patience',('2022 1st (Breece Hall), 2023 1st, Clyde Edwards-Helaire','Jonathan Taylor'),
'Fiely had finished last in 2021 and bought the best running back alive to make sure it did not happen again. Nelms had finished first and sold him, which looked like madness.|Taylor hurt his ankle, started six times for Fiely, and Fiely went 1–5 in those games. Hall tore his knee in his seventh match. Nelms finished eighth and kept waiting.|In 2023 Hall started sixteen games for Nelms, who won fourteen of them. He scored 37.1 in the semi-final and 23.1 in the final.',
'Sold at the top, collected eighteen months later. The spare first turned into Chris Olave, who is still there.'),
S('Fiely','Tommy','2 April 2024','Lamar buys a top seed',('Lamar Jackson','A.J. Brown, a 2024 1st (Xavier Worthy)'),
'Fiely had Goff, Gibbs, LaPorta and Montgomery, and wanted something to put on top. Tommy had just lost a semi-final and fancied a change.|Jackson scored 401 for Fiely in 2024, and Fiely went 12–3 and finished first. Brown started once for Tommy before being moved on to Nelms.|Then the playoffs came. Jackson scored 20.5 in the semi and Nelms scored 168.18.',
'Best regular season of Fiely’s life. He sold Jackson, injured, to George in 2026. See the lowlights.',True),
S('Tommy','Nelms','18 September 2024','Beaten by his own quarterback',('Brock Purdy, Michael Pittman','A.J. Brown'),
'Nelms was the champion and wanted a third star receiver. Tommy, who had signed for Brown five months earlier, wanted a quarterback he could rely on.|Fifteen months later they met in the final week of the season. Tommy won 138.90 to 138.70. Purdy scored 25.2 for him. Brown scored 11.1 for Nelms. It decided the top of the table: Tommy finished second and Nelms third.|Nelms had his answer a week later in the semi-final, 144.68 to 108.00. Purdy’s 30.9 was not enough, because Chris Olave scored 31.8 for Nelms. Tommy had drafted Olave and traded him to Nelms in 2023.',
'Purdy has 619 points for Tommy. Nelms found him on waivers for $31.'),
S('Aaron','Phil','12 September 2023','Two firsts to avoid the bowl',('Dak Prescott, James Conner','Two 1sts (Malik Nabers, Tetairoa McMillan)'),
'New manager, week one, a 57.98 defeat to George on the first weekend. Aaron did not intend to spend his first year being laughed at and paid Phil two first-round picks for two veterans.|They scored 458 for him that season. He still finished seventh, but in the consolation bracket they scored 37.3 against Phil and 46.1 against LeGarretBlunt, and he won both. Phil, beaten by the men he had sold, went on to the toilet bowl.',
'Two first-round picks for seventh place. It was worth it not to be tenth.',True),
]
LOSE=[
S('Tommy','George','20 November 2026','The trade that chose the last playoff place',('Bo Nix, Ashton Jeanty','Drake Maye (injured), a 2028 2nd'),
'George had drafted Maye in 2024 and sold him to Tommy that afternoon. Two years on he wanted him back. Maye had gone off hurt after ten snaps a few days before. George was in the thick of a playoff race and gave Tommy, who was in the same race, a fit quarterback and a fit running back.|In week 15 they played each other for fourth place. Nix scored 23.0 and Jeanty 19.5. George’s last two starters, Jaylen Warren and KC Concepcion, scored 8.5. George lost 135.02 to 112.28.|Undo the trade and the score is about 146 to 124 the other way. George makes the playoffs for the first time in his life.',
'Maye has not played a snap for George.',False),
S('Fiely','George','12 November 2026','Eight days earlier',('2027 1st, 2028 1st, 2027 2nd, 2028 2nd','Lamar Jackson (injured), Jaylen Warren'),
'The first of the two. Jackson had managed one snap since the start of October. George was 5–4, wanted him back for the run-in, and paid two firsts and two seconds.|He was not back for the run-in. Warren has scored 18 points.|Taken together, in eight days in November George acquired two quarterbacks who have produced no starts, and spent four picks, Nix and Jeanty on them.',
'George’s next first-round pick of his own is in 2029.',True),
S('George',"O'Keefe",'17 May 2025','The free swap',('Pick 2 (Omarion Hampton)','Pick 3 (Travis Hunter)'),
'O’Keefe had just taken over LeGarretBlunt’s team and its number two pick. George had numbers one and three. They swapped two for three. Nothing else was added, not even a fourth.|There is a kind reading: he wanted Hunter all along and got him anyway. Hunter then started five times for 36 points. O’Keefe cut him in September 2026.|Three days after that George signed him for $101, the joint-highest bid ever made in the league. Hunter has not started for George either.',
'Hampton has 156 points for George. In a normal league the man moving down gets something for it.'),
S('Miguel','Aaron','17 September 2024','Two and oh',('2026 1st (Jeremiyah Love, first overall)','D’Andre Swift, Austin Ekeler'),
'Aaron had won his first two games of 2024. Champions have started worse. He sent Miguel a first-round pick two years out, on the understanding that it would be a late one.|He finished fifth in a season with four playoff places. In 2025 he came ninth, and the pick was the first of the draft.|This one is on the lowlight page with an asterisk. Swift has scored 534 points and is still starting. Love has 30. For now, Aaron is winning his worst trade.',
'Miguel sees it differently and will explain if you let him.',True,lm='',rm=''),
S('George','Rosen','5 November 2023','All in',('2025 1st (Ashton Jeanty, first overall), Kirk Cousins','Matthew Stafford, a 2025 2nd, two later picks'),
'Rosen was 6–2 and Cousins had just ruptured his Achilles. He needed a quarterback that week. George had one.|It half worked. Stafford got Rosen to the final, where he lost to Nelms. Then the team fell apart, he finished last in 2024, and the 2025 first-round pick he had thrown in was number one overall.|Within a year of this deal Rosen had also sold McCaffrey and Henry, his first two picks at the startup.',
'George’s best piece of business. He has since given Jeanty to Tommy.'),
S('Fiely','Tommy','9 October 2021','Four weeks of Jared Goff',('Jared Goff','Chase Edmonds'),
'Tommy had pinched Goff at pick 134 in the startup draft. The Lions started 0–4 and Tommy swapped him for a running back.|Edmonds started seven times and scored 66. Fiely sat on Goff for a year, then started him sixteen times in each of 2022, 2023 and 2025. He has 1,173 points, the most of anyone Fiely has ever had.|Ten months later Fiely bought Edmonds back as well, for Terry McLaurin. That one Tommy won.',
'It is Fiely’s oldest and happiest relationship.',True),
S('Tommy','Fiely','19 August 2025','Kyren for a pamphlet',('Kyren Williams','Jaydon Blue, DeMario Douglas, a 2026 2nd'),
'Fiely had just had his best season and thought Williams’s knees had had theirs. He got a rookie, a slot receiver and a pick that went back to Tommy in November for Rashid Shaheed.|Williams started sixteen games for Tommy in 2025 and Tommy won twelve. Three of the wins, by 3.78, 4.10 and 0.20, would have been defeats with the next man up. Tommy finished second.|Fiely finished 7–8 and missed the playoffs by 26 points. Blue has never started.',
'391 points for Tommy. The return has produced 34 for Fiely.'),
S('Fiely','Miguel','17 November 2024','The rental that did not run',('Cooper Kupp','2026 1st (Jordyn Tyson)'),
'Fiely was on his way to 8–3 and shopping for the last piece. Kupp had been a Super Bowl MVP. The price was a first-rounder two years away.|Kupp started six times, scored 43 points in total, and managed 3.9 in the semi-final.|Miguel turned the pick into Saquon Barkley a year later. A year after that he turned Barkley into Fiely’s 2028 first-round pick, by way of Tommy.',
'So Miguel swapped Cooper Kupp for two seasons of other people and is holding another first from Fiely.',True,lm='sad',rm='win'),
]
def chain(items): return '<ol class="chain">'+''.join(f'<li>{face(o)}<div><p><b>{d}</b> {t}</p></div></li>' for o,d,t in items)+'</ol>'
C1=chain([('George','Before you start','George owns his own 2023 first-round pick. He is about to finish last in 2022. He does not know this.'),
('Miguel','August 2022','George sends it to Miguel with Alvin Kamara, for Mike Williams and A.J. Dillon. Williams and Dillon score 310 for George over two years.'),
('Fiely','8 August 2023','Miguel sends it on to Fiely, Kamara attached again, for Tee Higgins and pick six. Four days later Fiely drafts Jahmyr Gibbs with it.'),
('Miguel','9 August 2023','Miguel now holds pick six and trades it for Tony Pollard. Pollard scores 178 for him.'),
('George','12 August 2023','The buyer of pick six is George. He drafts Jaxon Smith-Njigba, 830 points and counting. He gave up Gibbs and got the next best thing back, by accident, in three moves.')])
C2=chain([('George','July 2024','George has the first pick in the draft. He sends it to Aaron, with Kirk Cousins, for Dak Prescott and Joe Burrow.'),
('Aaron','August 2024','Aaron drafts Caleb Williams: 718 points, and the foundation of the five-Bear line-up.'),
('Phil','October 2024','After four games George sends Burrow to Phil for Malik Nabers and Darnell Mooney. Burrow scores 29.0 in the 2025 semi-final and 20.4 in the final that Phil wins by 1.76.'),
('Fiely','June 2025','George sends Nabers, Mooney and Terry McLaurin to Fiely for Rashee Rice, Bo Nix, Jameson Williams and a first. Nabers tears his knee in September.'),
("O'Keefe",'September 2026','Rice goes to O’Keefe with two more receivers and George’s own first, for James Cook and Colston Loveland.'),
('Tommy','November 2026','Nix goes to Tommy, with Jeanty, for an injured Drake Maye.'),
('George','Christmas 2026','What George has left of the first pick in the 2024 draft: Prescott, Jameson Williams, Cook, Loveland, Maye. He came fifth.')])
C3=chain([('Tommy','September 2023','Raheem Mostert scores 41.7 on George’s bench. George sells him the next day to Tommy for a 2024 first-round pick.'),
('George','17 August 2024','George uses the pick, seventh overall, on Drake Maye.'),
('Tommy','The same afternoon, 4.33pm','He sells Maye to Tommy for Xavier Worthy and a second. The second becomes Jalen Milroe. Milroe never starts.'),
('Tommy','2024 to 2026','Maye scores 660 points for Tommy, who goes 13–3 in his starts in 2025.'),
('George','20 November 2026','George buys Maye back, injured, for a quarterback and a running back.'),
('Tommy','20 December 2026','Nix and Jeanty knock George out of the playoff race. Maye watches.')])
ODD=[(['Miguel','Tommy','Nelms'],'The two-dollar pick','On 11 October 2023 Miguel had $99 left to spend and wanted Diontae Johnson. That morning he sold Tommy a fourth-round pick for $2. Then he bid $101. Nelms had bid $100. The pick became Joe Milton. Johnson scored 2.2 in his only start that season.'),
(['Phil','Miguel','George'],'The summit meeting','8 August 2023. A three-team trade, the only one ever completed. Allen Robinson and Marshawn Lynch to Phil, Laviska Shenault to Miguel, David Bell to George. None of the four has started a game for his new team. Lynch had been retired for years. Phil cut him the same day.'),
(['Tommy','Miguel'],'Ten dollars for a legend','In May 2025 Tommy bought Raheem Mostert from Miguel for $10. It was the third time Mostert had been traded and the second time Tommy had bought him. He did not start.'),
(['George','Tommy'],'There and back','George gave Tommy a 2025 fourth-round pick in August 2024 and got the same pick back seven weeks later for Mike Gesicki. He used it on Isaac TeSlaa, then sent TeSlaa to Fiely for DeVonta Smith, who scored 140. Best use of a fourth-round pick on file.'),
(['Ben','Tommy'],'Lockett’s lap of honour','Ben sold Tyler Lockett, Austin Hooper and a second to Tommy for Javonte Williams in 2023. Williams has scored 612. In 2025 Ben gave Tommy a fourth to have Lockett back, apparently for sentimental reasons. He never started him.'),
(['Miguel','Nelms'],'Trey Lance, twice','George spent the 28th pick of the startup on Trey Lance. Nelms ended up with him, and in April 2024 Miguel paid a third-round pick. Miguel dropped him, then signed him again. He has scored 26 points in the league’s entire history, all for George, in two starts.'),
(['Phil','Ben'],'The quiet one','September 2024: Aaron Jones to Phil for Marquise Brown. Jones has scored 304. Brown has not started a game for Ben, and is on the roster now, waiting.'),
(['Miguel','LeGarretBlunt'],'Miguel’s first good deal','October 2021: Baker Mayfield from LeGarretBlunt for Michael Carter and a second. Mayfield then lost his job, twice. Miguel kept him for 96 weeks and has had 797 points.')]
TR=[('Tommy',52),('Miguel',33),('Fiely',33),('George',26),('Phil',26),('Nelms',12),('Rosen',9),('Aaron',8),('Ben',6),('LeGarretBlunt',5),("O'Keefe",5),('wisegoldfish',4)]
def build():
    bars=''.join(f'<li><span>{o.replace(chr(39),"’")}</span><span class="b"><i style="--v:{n/52:.3f}"></i>{n}</span></li>' for o,n in TR)
    odd=''.join(f'<div><div class="faces">{"".join(face(o) for o in f)}</div><h3>{t}</h3><p>{x}</p></div>' for f,t,x in ODD)
    ODDN=len(ODD)
    body=f'''<section style="padding-bottom:0"><div class="w"><h1>Trades</h1><p class="lead">109 of them so far. A trade calculator will tell you what a player is worth today. This page is about what people were trying to do, and whether it worked in the season they were trying to do it in.</p></div></section>
<section><div class="w">{scene('stall','Tommy behind a market stall selling second-hand helmets, with signs reading 2nd, 1st + 4th, 2 for £2 and No returns.','Open seven days.')}<h2 style="margin-top:1.2em">Highlights</h2>{"".join(WIN)}</div></section>
<section style="background:#ff9a5c"><div class="w"><h2>Lowlights</h2><p class="lead">Every one of these was somebody else’s highlight.</p>{"".join(LOSE)}</div></section>
<section class="paper"><div class="w"><h2>Follow the thing</h2><p class="lead">Three assets, passed from hand to hand.</p><div class="cols three"><div><h3>The Gibbs pick</h3>{C1}</div><div><h3>The first pick of 2024</h3>{C2}</div><div><h3>Drake Maye, a love story</h3>{C3}</div></div></div></section>
<section><div class="w"><h2>Small print</h2><div class="facts">{odd}</div></div></section>
<section class="paper"><div class="w"><h2>Who does the dealing</h2><div class="cols"><div><p>Trades each manager has been part of.</p><ul class="bars">{bars}</ul></div><div><h3>The usual suspects</h3><p>Tommy and Fiely have done 14 deals. Tommy and Miguel have also done 14. Take Tommy out and the rest of the league has managed 57 in six seasons.</p><h3>Never on speaking terms</h3><p>Ben has traded with Tommy, Phil and George and nobody else. Aaron has never traded with Tommy, which must have taken some doing. O’Keefe has dealt with only Tommy and George.</p><h3>When it happens</h3><p>October and November, 24 each. August has 21, mostly in the week of the rookie draft. The 2024 season holds the record with 28.</p><p><a href="ledger.html"><b>See all 109 trades</b></a></p></div></div></div></section>'''
    page('trades.html','Trades','The trades that won titles and the ones that lost them, with what each side was trying to do.',body)
