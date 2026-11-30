import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('lateral','at or toward the side','צדדי','at, toward, or coming from the side',['central','upward'],[
 ('The crab made a {lateral} move across the sand.','sideways','The crab made a central move across the sand.'),
 ('The car has {lateral} mirrors on both doors.','side','The car has central mirrors on both doors.'),
 ('He got a {lateral} job move, not a promotion.','sideways','He got a central job move, not a promotion.')]),
('linear','in a straight line','ליניארי','following a straight line or going one step after another',['curved','random'],[
 ('The graph shows a {linear} trend.','straight-line','The graph shows a curved trend.'),
 ('Her story was {linear}, from start to end.','straight','Her story was random, from start to end.'),
 ('This is a {linear} equation.','straight-line','This is a curved equation.')]),
('logical','following clear reasoning','הגיוני','following clear and sensible reasoning',['silly','random'],[
 ('The next step is the {logical} one.','sensible','The next step is the silly one.'),
 ('It was a {logical} choice for a careful person.','sensible','It was a silly choice for a careful person.'),
 ('She gave a {logical} answer.','sensible','She gave a random answer.')]),
('magnetic','able to pull metal','מגנטי','having the power to attract iron and some other metals',['plastic','heavy'],[
 ('The fridge door has a {magnetic} strip.','magnet','The fridge door has a plastic strip.'),
 ('The Earth has a {magnetic} field.','magnet','The Earth has a heavy field.'),
 ('Iron is a {magnetic} metal.','magnet','Iron is a plastic metal.')]),
('manual','done by hand','ידני','done by hand rather than by machine',['automatic','digital'],[
 ('He does {manual} work in the garden.','hand','He does automatic work in the garden.'),
 ('The car has a {manual} gearbox.','hand-operated','The car has an automatic gearbox.'),
 ('They did a {manual} count of the votes.','hand','They did an automatic count of the votes.')]),
('maternal','of a mother','אמהי','relating to or like a mother',['paternal','distant'],[
 ('She showed {maternal} love for the puppy.','motherly','She showed paternal love for the puppy.'),
 ('My {maternal} grandmother lives in Haifa.','mother\'s side','My paternal grandmother lives in Haifa.'),
 ('Her {maternal} instincts were strong.','motherly','Her paternal instincts were strong.')]),
('mathematical','of numbers and shapes','מתמטי','relating to mathematics',['musical','literary'],[
 ('He solved the {mathematical} problem quickly.','math','He solved the musical problem quickly.'),
 ('She has a {mathematical} mind.','math','She has a literary mind.'),
 ('The model uses {mathematical} formulas.','math','The model uses musical formulas.')]),
('mechanical','of machines','מכני','relating to machines or how they work',['natural','verbal'],[
 ('The clock has a {mechanical} movement.','machine','The clock has a natural movement.'),
 ('The plane had a {mechanical} problem.','machine','The plane had a verbal problem.'),
 ('He studies {mechanical} engineering.','machine','He studies natural engineering.')]),
('monetary','of money','כספי','relating to money',['musical','physical'],[
 ('The bank controls {monetary} policy.','money','The bank controls musical policy.'),
 ('The painting has great {monetary} value.','money','The painting has great physical value.'),
 ('They offered no {monetary} reward.','money','They offered no physical reward.')]),
('neural','of nerves','עצבי','relating to nerves or the brain',['muscle','bone'],[
 ('The {neural} pathways carry signals to the brain.','nerve','The muscle pathways carry signals to the brain.'),
 ('She studies {neural} activity in sleep.','nerve','She studies bone activity in sleep.'),
 ('The injury caused {neural} damage.','nerve','The injury caused bone damage.')]),
('numerical','shown in numbers','מספרי','expressed in or relating to numbers',['verbal','visual'],[
 ('The list is in {numerical} order.','number','The list is in verbal order.'),
 ('They gave a {numerical} score for each answer.','number','They gave a verbal score for each answer.'),
 ('The team has a {numerical} advantage.','number','The team has a visual advantage.')]),
('optical','of sight and light','אופטי','relating to sight or light',['hearing','sound'],[
 ('The magician used an {optical} illusion.','eye','The magician used a hearing illusion.'),
 ('The shop sells {optical} lenses.','sight','The shop sells hearing lenses.'),
 ('The {optical} cables carry light.','fiber','The hearing cables carry light.')]),
]
build(W,'scripts/packBatch111.json')
