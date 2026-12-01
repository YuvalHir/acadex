import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('socially','in society','חברתית','in a way that relates to people and how they meet',['privately','rarely'],[
 ('He is {socially} shy.','publicly','He is privately shy.'),
 ('The rule is unfair {socially}.','in society','The rule is unfair rarely.'),
 ('They met {socially} after work.','for fun','They met privately after work.')]),
('statistically','by the numbers','סטטיסטית','in a way that uses numbers collected from many cases',['randomly','never'],[
 ('The change is {statistically} important.','by the numbers','The change is randomly important.'),
 ('She is {statistically} likely to win.','by the numbers','She is randomly likely to win.'),
 ('The two groups differ {statistically}.','by the numbers','The two groups differ randomly.')]),
('strictly','in a firm way','בקפדנות','in a very firm way that allows no exceptions',['loosely','kindly'],[
 ('Smoking is {strictly} forbidden here.','absolutely','Smoking is loosely forbidden here.'),
 ('The teacher {strictly} follows the rules.','firmly','The teacher kindly follows the rules.'),
 ('This room is {strictly} for staff.','only','This room is loosely for staff.')]),
('sufficiently','enough','במידה מספקת','to the amount that is needed',['barely','overly'],[
 ('He did not sleep {sufficiently}.','enough','He did not sleep barely.'),
 ('She studied {sufficiently} for the test.','enough','She studied overly for the test.'),
 ('The room is {sufficiently} warm.','plenty','The room is barely warm.')]),
('supposedly','as people say','כביכול','according to what people believe, often without proof',['surely','proudly'],[
 ('He is {supposedly} the best player.','reportedly','He is surely the best player.'),
 ('The house is {supposedly} haunted.','reportedly','The house is surely haunted.'),
 ('She {supposedly} left early.','reportedly','She proudly left early.')]),
('technically','in a strict sense','טכנית','in a way that follows the exact rules or facts',['loosely','happily'],[
 ('The shop is {technically} closed.','strictly','The shop is loosely closed.'),
 ('He is {technically} still a student.','strictly speaking','He is loosely still a student.'),
 ('The story is {technically} correct.','strictly speaking','The story is loosely correct.')]),
('syntactic','of sentence order','תחבירי','related to the way words are put in order in a sentence',['musical','visual'],[
 ('That is one {syntactic} mistake.','word-order','That is one musical mistake.'),
 ('We studied {syntactic} patterns.','word-order','We studied visual patterns.'),
 ('There is a {syntactic} problem here.','word-order','There is a visual problem here.')]),
('unintelligible','impossible to understand','בלתי מובן','impossible to understand because it is not clear',['clear','loud'],[
 ('His speech was {unintelligible}.','unclear','His speech was clear.'),
 ('The note was {unintelligible}.','unclear','The note was loud.'),
 ('The radio sounded {unintelligible}.','unclear','The radio sounded clear.')]),
]
build(W,'scripts/packBatch141.json')
