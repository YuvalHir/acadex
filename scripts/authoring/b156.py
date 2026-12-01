import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('pi','circle number','פאי','the number 3.14, which is the ratio of a circle\u2019s edge to its width',['gravity','speed'],[
 ('The number {pi} is about three point one four.','circle ratio','The number gravity is about three point one four.'),
 ('She memorized a hundred digits of {pi}.','circle ratio','She memorized a hundred digits of speed.'),
 ('We use {pi} to find the area of a circle.','circle ratio','We use speed to find the area of a circle.')]),
('pre','before','לפני','before, used at the start of a word',['after','during'],[
 ('Read the {pre}-test notes first.','before','Read the after-test notes first.'),
 ('He took a {pre}-war photo.','before','He took a during-war photo.'),
 ('She teaches at one {pre}-school.','before','She teaches at one after-school.')]),
('precipitate','trigger','לגרום','to make something happen suddenly',['prevent','delay'],[
 ('The news could {precipitate} a crisis.','trigger','The news could prevent a crisis.'),
 ('A small error may {precipitate} a fall.','cause','A small error may delay a fall.'),
 ('High prices can {precipitate} a protest.','trigger','High prices can prevent a protest.')]),
('semi','half','חצי','half, or partly',['full','double'],[
 ('They lost the {semi}-final.','half','They lost the full-final.'),
 ('He drew a {semi}-circle on the board.','half','He drew a double-circle on the board.'),
 ('She is one {semi}-professional singer.','half','She is one full-professional singer.')]),
('sub','under','תת','under or below, used at the start of a word',['over','above'],[
 ('It was {sub}-zero outside.','under','It was over-zero outside.'),
 ('The work was {sub}-standard.','under','The work was above-standard.'),
 ('She joined one {sub}-committee.','under','She joined one over-committee.')]),
('suicide','self-inflicted death','התאבדות','the act of a person killing themselves',['traffic','crime'],[
 ('The charity works on {suicide} prevention.','self-inflicted death','The charity works on traffic prevention.'),
 ('They study {suicide} rates among students.','self-inflicted death','They study crime rates among students.'),
 ('A {suicide} helpline is open all night.','self-harm','A crime helpline is open all night.')]),
('super','very','סופר','very, or better than usual',['barely','less'],[
 ('The train is {super}-fast.','very','The train is barely-fast.'),
 ('The pizza was {super}-big.','very','The pizza was less-big.'),
 ('She feels {super}-happy today.','very','She feels barely-happy today.')]),
('tech','technology','טכנולוגיה','machines, computers and new tools',['farming','mining'],[
 ('She works in {tech}.','computers','She works in farming.'),
 ('The {tech} company hired ten people.','computer','The farming company hired ten people.'),
 ('He loves new {tech}.','gadgets','He loves new farming.')]),
('trans','across','חוצה','across or through, used at the start of a word',['along','under'],[
 ('It was one {trans}-Atlantic flight.','across','It was one along-Atlantic flight.'),
 ('They took one {trans}-continental train.','across','They took one under-continental train.'),
 ('The {trans}-Siberian railway is long.','across','The under-Siberian railway is long.')]),
]
build(W,'scripts/packBatch156.json')
