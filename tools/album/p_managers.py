from base import *
SEED={'Phil':[4,9,10,3,4,3],'Nelms':[1,8,1,4,3,1],'Ben':[3,1,5,2,1,2],'Tommy':[5,3,3,7,2,4],'Rosen':[7,4,2,10,10,8],'Fiely':[10,6,4,1,5,6],"O'Keefe":[0,0,0,0,8,10],'Aaron':[0,0,7,5,9,9],'Miguel':[2,2,6,6,7,7],'George':[9,10,9,8,6,5],'wisegoldfish':[6,5,0,0,0,0],'LeGarretBlunt':[8,7,8,9,0,0]}
CH={2021:'Ben',2022:'Miguel',2023:'Nelms',2024:'Ben',2025:'Phil'}; TB={2021:'George',2022:'Phil',2023:'Phil',2024:'Rosen',2025:"O'Keefe"}
TRD={'Tommy':52,'Miguel':33,'Fiely':33,'George':26,'Phil':26,'Nelms':12,'Rosen':9,'Aaron':8,'Ben':6,'LeGarretBlunt':5,"O'Keefe":5,'wisegoldfish':4}
ADDS={'Phil':174,'Miguel':145,'Fiely':102,'Nelms':90,'George':76,'Tommy':61,'Rosen':53,'Aaron':39,'Ben':29,'wisegoldfish':18,"O'Keefe":11,'LeGarretBlunt':7}
TOP={'Phil':'Trevor Lawrence, 1,103','Nelms':'Jalen Hurts, 1,727','Ben':'Josh Allen, 2,226','Tommy':'Patrick Mahomes, 961','Rosen':'Jaylen Waddle, 831','Fiely':'Jared Goff, 1,173',"O'Keefe":'James Cook, 324','Aaron':'Caleb Williams, 718','Miguel':'Justin Herbert, 1,496','George':'Dak Prescott, 882','wisegoldfish':'Joe Burrow, 676','LeGarretBlunt':'Josh Jacobs, 850'}
ROLE={'Ben':'Doctor of chemistry. Two titles, forty players','Nelms':'Lives in a mine in Australia. Best record since 2023','Tommy':'Tommy’s Independent Trading. No returns','Miguel':'Collector of draft picks, and once of a trophy','Phil':'Master of batteries. Runs flat, recharges, wins','Fiely':'Every Detroit Lion he can carry','Rosen':'Ball knower. The balls were not always being played','Aaron':'Father of two young children. Bears fan when they are asleep','George':'Jockey, surgeon, five regular-season finishes outside the top five',"O'Keefe":'Arrived 2025 with a hockey stick and a Ravens shirt','wisegoldfish':'2021 and 2022. Handed the team to Aaron','LeGarretBlunt':'2021 to 2024. Handed the team to O’Keefe'}
ROLE['George']='Jockey and surgeon. Six seasons, no playoffs'
T={
'Ben':[('He leaves it alone.','Ben has started 40 different players in six years. Fiely has started 88. Nine of the men Ben drafted in August 2021 have never left: Josh Allen, Ja’Marr Chase, Amon-Ra St. Brown, DK Metcalf, Courtland Sutton, Keenan Allen, Tua Tagovailoa, David Njoku and Devin Singletary.'),
('When he does move, it hurts.','Six trades, the fewest of the eight founders still here. One brought Joe Mixon and Kyler Murray, another Jonathan Taylor. Mixon scored 53.1 for him in 2022, the best game any starter has had in this league. Taylor’s 39.8 won the 2024 semi-final by 0.16.'),
('Allen, always Allen.','Josh Allen has started 94 of Ben’s hundred weeks and scored 2,226 points. That is nearly 500 more than any other player has scored for one manager. Allen went to the University of Wyoming, which means Ben has started more Wyoming men than products of any other college.'),
('His bad day was very bad.','The third-place game of 2022: Tagovailoa did not play, nobody scored a touchdown, and Ben lost to Fiely with 51.02. It is one of two starting line-ups in the league’s history without a touchdown. George owns the other.'),
('The run.','Eleven straight regular-season wins from week 13 of 2024 to week 8 of 2025. Tommy ended it, 103.96 to 99.86. In between, Ben also won a title.')],
'Nelms':[('The Ed Bowl.','Seven wins to Rosen’s three, plus the 2023 final, 152.78 to 121.62. Rosen won the latest one, 145.02 to 102.70, and ended a run of nine wins.'),
('The night shift.','37 of his 153 waiver and roster moves were made between midnight and 6am, UK time. In Australia that is a normal working day. In the league it means the rest of you wake up and the running back has gone.'),
('He owns Phil.','Nine regular-season meetings, nine wins. It started in week 5 of 2021 with a 186.90 to 88.44 win and has carried on through a fire sale, two toilet bowls and a title. Phil has beaten him once when it counted: the 2025 final, by 1.76.'),
('One bad year, used well.','He finished eighth in 2022 and spent it gathering first-round picks. By the 2023 draft he had four of the first eleven. Bijan Robinson, C.J. Stroud and De’Von Achane were champions within five months.'),
('The one that got away.','He lost that 2025 final with Jalen McMillan’s 14.9 on the bench and CeeDee Lamb’s 7.1 in the team. Swap them and Nelms has a second title. Nobody would have swapped them.'),
('Louis Rees-Zammit.','With the 36th pick in 2024 he drafted a Welsh rugby union winger. He was dropped the following May without having played a down, and went back to rugby.'),
('Now.','13–2 in 2026 with nine straight wins, the best record any team has had. He has also used the youngest line-ups in the league on average, a shade over 25.')],
'Tommy':[('Fifty-two deals.','Tommy has been in 52 of the league’s 109 trades. If two managers swapped players this decade there was nearly an even chance one of them was him. He has done 14 with Fiely and 14 with Miguel, and has never once dealt with Aaron.'),
('The quarterback stall.','Lamar Jackson, Justin Fields, Patrick Mahomes, Brock Purdy, Bo Nix twice, Drake Maye. All bought or sold. He drafted Jared Goff at pick 134 and let him go five weeks later for Chase Edmonds. Goff has scored 1,173 points for Fiely since. Edmonds scored 66.'),
('He sets a proper team.','For all that churn, only one of his starters in six years failed to play: DeAndre Hopkins, week 17 of 2022, in a game that counted for nothing. Rosen has done it 34 times.'),
('The luckiest man here.','Going by weekly scores Tommy should have won about 48 games. He has won 54. That includes the closest result in the league’s history, 115.06 to 115.00 over Nelms in 2024, and a 0.20 win over the same man a year later.'),
('Still waiting.','Second in the first season, third place in two others, top-three seeds in 2022, 2023 and 2025, no title. He is in the semi-finals again.'),
('Unbeaten in week 13.','6–0. In week 6 he is 1–5.')],
'Miguel':[('Picks.','Miguel holds seven first-rounders for the next three drafts. Three are his own, two were Tommy’s, one was Aaron’s and one was Fiely’s. He already used the first pick of 2026 on Jeremiyah Love, who has scored 30 points in four starts.'),
('He won it by doing the opposite.','For the 2022 title he bought Alvin Kamara, Geno Smith and Tyreek Hill in eleven weeks. All three started the final. He has not won a playoff game since, having not been in one.'),
('Big spender.','$628 of free-agent money over six years, more than anyone. $101 of it went on Diontae Johnson, who gave him five starts and 43.4 points. His best signing, Puka Nacua, was free.'),
('Emperor Jimmu Garoppolo.','He named the team after his quarterback and then traded the quarterback to Rosen for Drake London. The name outlasted the man.'),
('Old flames.','Chris Brooks has joined this roster five separate times, most recently a week ago. Denzel Mims managed four. Marshawn Lynch, long retired, managed three.'),
('He cannot beat Ben.','Two wins in ten, and seven defeats in a row. He is 9–3 against George.')],
'Phil':[('One and fourteen.','Phil sold most of a team in the autumn of 2022, won the toilet bowl, went 1–14 the next year and won it again. In the week 9 low point he scored 45.34. His best possible line-up that day would have managed 76.84.'),
('Then the other thing.','Two years later he was champion with Joe Burrow, Trevor Lawrence, Derrick Henry, Christian McCaffrey and Justin Jefferson, all of them acquired by trade. Not one player from his startup draft is still on the roster. Nobody else who was at the startup can say that.'),
('Young and old.','He has fielded both the youngest line-up in the league’s history (average age 23.3, week 14 of 2023) and the oldest (30.4, week 11 of 2025).'),
('Wrong opponent.','He has posted the second-highest score of the week and lost on three occasions. Thirty-one of his defeats would have been wins with his best line-up, more than anyone else.'),
('He never sits still.','174 players added, the most in the league. Joe Flacco has been signed four times. Jauan Jennings cost his entire $100 budget in August 2024 and was cut eleven days later. Ben picked Jennings up for nothing, and he scored 7.1 in the semi-final that Ben won by 0.16.'),
('Commissioner.','He has twice used the office to put things back: in 2023 he took Tommy DeVito back off Aaron a day after Aaron claimed him, and in 2026 he returned Carson Beck, whom Aaron had dropped the day before. George had already bid $101 for Beck and Fiely $55.')],
'Fiely':[('The Lions.','213 Detroit Lions have started for Fiely, worth 3,197 points. In 2024 he ran five of them at once in three different weeks (Goff, Gibbs, Montgomery, Williams and LaPorta) and won all three. He finished that season 12–3 and top.'),
('Worst to first, slowly.','Tenth in 2021, sixth, fourth, then first. In the first playoff game of 2024 he met Nelms and lost 168.18 to 140.92, the highest score by any beaten semi-finalist.'),
('The first pick.','He took Patrick Mahomes first in the startup draft, sold him to Tommy in November 2022, and bought him back in June 2026. Mahomes scored 961 points for Tommy in between.'),
('Revolving door.','88 different starters, the most in the league. Two men have watched the lot from inside: Daniel Jones and Juwan Johnson have been on the roster since the startup.'),
('The Tom Bowl.','He has beaten O’Keefe in every meeting: 111.20 to 54.50, 134.58 to 65.64, 106.58 to 74.88 and 117.62 to 103.00. O’Keefe is getting closer. At this rate he wins one in 2028.'),
('A strange weakness.','He is 2–5 against Aaron, who loses to nearly everyone else.')],
'Rosen':[('The Ed Bowl.','He trails Nelms three to seven and lost the 2023 final to him. In the last week of 2026, without having made a single move all season, he beat the top seed by 42.32.'),
('The highest score there has ever been.','227.26 against Fiely in week 8 of 2022. Christian McCaffrey and Derrick Henry had 35.3 each. He left D’Onta Foreman’s 31.8 on the bench. The spare quarterback, Marcus Mariota, was turning 29 that day and scored 24.4.'),
('Two finals, two defeats.','2022 to Miguel, 2023 to Nelms. In 2023 he scored more points than any other team and had the kindest season against him too. He won six games in the next two years put together.'),
('The great sell-off.','He gave up Drake London, Henry and McCaffrey inside fourteen months. London went for Jimmy Garoppolo, who started once, scored 9.9, and is still on the roster three years later.'),
('Did not play.','34 of his starters have been inactive, injured, on a bye or otherwise absent. Three of them were in the same line-up in week 10 of 2025, and three more in week 2 of 2026.'),
('Hands off.','In the 2026 season he has made no trades, no waiver claims and no drops. The last transaction on his account is dated 18 May 2025. In that time he produced a perfect line-up, 144.50 in week 11 of 2026. It is one of two the league has ever seen.')],
'Aaron':[('He took on somebody else’s mess.','Aaron inherited wisegoldfish’s team in 2023, with Joe Burrow and Saquon Barkley on it. Neither is there now. DJ Moore, bought in his first week, still is.'),
('Bears, in quantity.','168 Chicago starts. Twice in 2025 he put out five Bears together, which produced team totals of 68.00 and 71.12 and two defeats.'),
('A 2–0 start.','He opened 2024 with two wins, decided the moment had come and sent Miguel his 2026 first-round pick for D’Andre Swift and Austin Ekeler. He finished 8–7, one place short. The pick turned into the first of the draft.'),
('It was still useful.','Swift has started 41 times for him and scored 534. In week 15 of 2025 his 22.1 beat George 116.92 to 103.54. Had George won, George would have made the playoffs in place of Phil. Phil won the league.'),
('Bogeyman.','He is 23–37 overall and 5–2 against Fiely. He is also 4–0 in week 13 and 0–4 in weeks 4, 7, 8 and 11.')],
'George':[('Six years, no playoffs.','Ninth, tenth, ninth, eighth, sixth, fifth. He has improved in each of the last four seasons and is on course to qualify in 2027, for which he has already traded away his first-round pick.'),
('Tebow.','Tim Tebow was signed at 11.28pm on 31 August 2021, two weeks after Jacksonville released him. A hundred weeks later he is still there, using a place. He has no starts. In all that time George has never started anyone who was actually a Jaguar.'),
('44.44.','The lowest score on record, from week 12 of 2022. Matthew Stafford, Allen Robinson and Raheem Mostert did not play. Brian Robinson, Christian Watson and A.J. Dillon did, from the bench, and scored 54.8. His best line-up was worth 128.30.'),
('2025, the cruel one.','Third in the league for points and out. With any other manager’s fixtures he would have won more games. With Nelms’s he would have won ten. He lost in week 14 by 6.82 with 72 points on the bench, and in week 15 to Aaron. Winning either would have put him in.'),
('Deadline week.','He is 0–6 in week 11.'),
('He has won things.','Four of six against Aaron, which settles the matter of the bet. In 2025 he put 175.22 on Nelms with Jameis Winston’s 32.7 still on the bench. In 2023 he beat a Nelms side that lost only two other games on its way to the title.')],
"O'Keefe":[('An opening statement.','O’Keefe took over in 2025 owning the second pick in the draft. His first act was to swap it with George for the third pick, straight, with nothing added. George took Omarion Hampton. O’Keefe took Travis Hunter, started him five times, cut him in September 2026, and watched George sign him for $101.'),
('Tyrod Taylor.','He started Taylor in weeks 15, 16 and 17 of 2025. Taylor played in none of them. The third was the toilet bowl, which O’Keefe lost to Rosen 60.44 to 49.64 with Philip Rivers’s 8.8 and Colston Loveland’s 18.4 on the bench. Those two would have been enough.'),
('Lowest of everything.','92.15 points a game, the lowest average of all twelve managers. Eight defeats in a row to finish 2026. He is 8–22.'),
('Yet.','He has beaten Miguel three times out of four and Rosen both times. In week 14 of 2025 he ended Tommy’s seven-game run and prevented him from finishing top.'),
('Steady hands.','Only 34 different starters and 11 pick-ups. His weekly scores vary less than anybody’s. They are just low.')],
'wisegoldfish':[('Two years, two playoffs.','Seeded sixth in 2021 and fifth in 2022, knocked out in the quarter-finals both times. The second was 148.22 to 145.48 against Rosen, when 145.48 would have won any of the other quarter-finals but one.'),
('Quarterbacks.','Trevor Lawrence and Joe Burrow with back-to-back picks in the startup draft. Lawrence started once for them, then went to Phil for Saquon Barkley. Phil won the 2025 title with both Lawrence and Burrow.'),
('Tom Brady, 45.','The oldest player ever to start in this league. In the last week before the team changed hands, Brady scored 37.68. He retired a month later.'),
('Unfinished business.','A winning record against both Nelms and Tommy, 2–1 each, which nobody else in the league can claim. Three wins out of three against LeGarretBlunt.')],
'LeGarretBlunt':[('The unluckiest seat.','Eighteen wins from 58, when the weekly scores say it should have been 22 or 23. Lost by 1.06, 1.18, 1.24, 1.56 and 1.86 in various years. Scored 162.72 in the last week of 2021, the most anyone has ever lost with.'),
('Raiders and Alabama.','104 Raiders starts and 191 by Alabama players. Josh Jacobs was both, and scored 850 points for them.'),
('$85 on Joe Flacco.','October 2021. Flacco sat on the bench for 27 weeks without starting.'),
('Seven signings in four years.','Phil has made seven in a fortnight.'),
('What was left behind.','Jayden Daniels, Josh Jacobs and James Cook. O’Keefe has since traded Cook to George.')],
}
def stats(o):
    w=l=pf=0;b=(0,);lo=(999,)
    for y,k,a,c,s,t,z in REG:
        for me,op,p,q in((a,c,s,t),(c,a,t,s)):
            if me!=o: continue
            w+=p>q;l+=p<q;pf+=p; b=max(b,(p,y,k,op)); lo=min(lo,(p,y,k,op))
    return w,l,pf/(w+l),b,lo
def build():
    SC={'Nelms':scene('mine','Nelms in his mine shaft at night, behind a laptop that reads 03:12.','The night shift.'),
        'Miguel':scene('vault','Miguel celebrating behind a heap of draft picks in a vault.','Miguel at home with his picks.'),
        'Rosen':scene('office','Rosen’s desk: an empty chair, cobwebs, unopened trade offers and a calendar that says trades 0, waivers 0, wins 6.','Rosen’s office, 2026.')}
    order=['Ben','Nelms','Tommy','Miguel','Fiely','Phil','Rosen','Aaron','George',"O'Keefe",'wisegoldfish','LeGarretBlunt']
    J=''.join(f'<li><a href="#{o.lower().replace(chr(39),"")}">{face(o)}<br>{o.replace(chr(39),"’")}</a></li>' for o in order)
    R=''
    for o in order:
        n=o.replace("'","’"); w,l,av,b,lo=stats(o); life=''
        for i,s in enumerate(SEED[o]):
            y=2021+i
            if not s: life+=f'<li class="none"><span class="s">–</span>{y}</li>'; continue
            c='champ' if CH.get(y)==o else 'bowl' if TB.get(y)==o else ''
            life+=f'<li class="{c}"><span class="s">{s}</span>{y}{"<br>champion" if c=="champ" else "<br>toilet" if c=="bowl" else ""}</li>'
        ch=o in CH.values()
        st=[('Record',f'{w}–{l}'),('Points a game',f'{av:.1f}'),('Best',f'{b[0]:.2f} v {b[3]}, {b[1]}'),('Worst',f'{lo[0]:.2f} v {lo[3]}, {lo[1]}'),('Top scorer',TOP[o]),('Trades',TRD[o]),('Players signed',ADDS[o])]
        R+=f'<article class="prof" id="{o.lower().replace(chr(39),"")}"><div>{stk(o,"",n,ch)}<dl class="stat">{"".join(f"<dt>{a}</dt><dd>{str(c).replace(chr(39),chr(8217))}</dd>" for a,c in st)}</dl></div><div><h2>{n}</h2><p class="role">{ROLE[o]}</p><ol class="life" aria-label="Regular-season finish by year">{life}</ol><div class="tales">{"".join(f"<p><b>{a}</b> {c}</p>" for a,c in T[o])}</div></div></article>{SC.get(o,"")}'
    body=f'<section style="padding-bottom:0"><div class="w"><h1>The managers</h1><p class="lead">In order of regular-season winning percentage, which is the last time this page will be fair. The strip under each name shows where they finished in the table each year. Shiny stickers are for champions.</p><ul class="jump">{J}</ul></div></section><div class="w">{R}</div>'
    page('managers.html','The managers','Ten managers and two predecessors: records, habits, best days and worst line-ups.',body)
