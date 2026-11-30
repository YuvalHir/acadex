import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('mutation','change in genes','מוטציה','a change in the genes of a living thing',['copy','disease'],[
 ('The virus developed a new {mutation}.','change in its genes','The virus developed a new copy.'),
 ('This {mutation} makes the plant resist insects.','change in genes','This disease makes the plant resist insects.'),
 ('Scientists found a rare {mutation}.','change in genes','Scientists found a rare copy.')]),
('nationalism','strong pride in one\'s nation','לאומיות','strong loyalty to one\'s own country',['tolerance','trade'],[
 ('Strong {nationalism} grew after the war.','pride in the nation','Strong trade grew after the war.'),
 ('Rising {nationalism} worried neighbors.','pride in the nation','Rising trade worried neighbors.'),
 ('The speech was full of {nationalism}.','pride in the nation','The speech was full of tolerance.')]),
('necessity','something you must have','הכרח','something that is needed and cannot be avoided',['luxury','choice'],[
 ('Water is a basic {necessity}.','must-have','Water is a basic luxury.'),
 ('A car is a {necessity} in the countryside.','must-have','A car is a luxury in the countryside.'),
 ('She bought food out of {necessity}.','need','She bought food out of luxury.')]),
('niche','small specialized area','נישה','a small, special area of the market or of life',['crowd','center'],[
 ('The company found a profitable {niche}.','small special area','The company found a profitable crowd.'),
 ('She works in a {niche} market.','small special','She works in a crowd market.'),
 ('The animal fills a unique {niche}.','special role','The animal fills a unique center.')]),
('norm','usual standard','נורמה','a standard that is usual or expected',['exception','rarity'],[
 ('Long hours are the {norm} here.','usual standard','Long hours are the exception here.'),
 ('Social {norm} shapes how we behave.','usual standard','Social rarity shapes how we behave.'),
 ('Remote work has become the {norm}.','usual standard','Remote work has become the rarity.')]),
('objection','reason for disagreeing','התנגדות','a statement that you disagree with or dislike something',['approval','praise'],[
 ('She raised one strong {objection}.','statement of disagreement','She raised one strong approval.'),
 ('The judge accepted the {objection}.','statement of disagreement','The judge accepted the approval.'),
 ('His main {objection} was the cost.','reason for disagreeing','His main praise was the cost.')]),
('observer','person who watches','צופה','a person who watches or notices what happens',['participant','actor'],[
 ('The {observer} took notes on the meeting.','watcher','The participant took notes on the meeting.'),
 ('A neutral {observer} joined the talks.','watcher','A neutral actor joined the talks.'),
 ('The careful {observer} noticed small changes.','watcher','The careful actor noticed small changes.')]),
('occupation','job','משלח יד','the work that a person does to earn money',['hobby','holiday'],[
 ('Please write your {occupation} on the form.','job','Please write your hobby on the form.'),
 ('Teaching is a respected {occupation}.','job','Teaching is a respected hobby.'),
 ('His {occupation} requires long travel.','job','His hobby requires long travel.')]),
('occurrence','event that happens','אירוע','the fact of something happening, or an event',['absence','cure'],[
 ('Floods are a common {occurrence} here.','event','Floods are a common absence here.'),
 ('The {occurrence} of errors is rare.','happening','The absence of errors is rare.'),
 ('Such storms are a rare {occurrence}.','event','Such storms are a rare cure.')]),
('onset','beginning of something unpleasant','התחלה','the start of something, usually something unpleasant',['end','recovery'],[
 ('The {onset} of winter brought snow.','start','The end of winter brought snow.'),
 ('Doctors noted the early {onset} of symptoms.','start','Doctors noted the early recovery of symptoms.'),
 ('The {onset} of the disease was sudden.','start','The recovery of the disease was sudden.')]),
('overview','general summary','סקירה','a short description of the main points of something',['detail','conclusion'],[
 ('The book gives a clear {overview} of history.','general summary','The book gives a clear detail of history.'),
 ('She wrote a short {overview} of the plan.','general summary','She wrote a short detail of the plan.'),
 ('The first chapter is a broad {overview}.','general summary','The first chapter is a broad detail.')]),
('paradox','statement that seems to contradict itself','פרדוקס','a situation or statement that seems impossible but may be true',['fact','rule'],[
 ('It is a real {paradox} that the richest town has the poorest roads.','contradiction','It is a real rule that the richest town has the poorest roads.'),
 ('The {paradox} puzzled the students.','strange contradiction','The rule puzzled the students.'),
 ('Her success was a strange {paradox}.','contradiction','Her success was a strange rule.')]),
]
build(W,'scripts/packBatch101.json')
