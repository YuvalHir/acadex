import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('ease','no difficulty','קלות','the quality of being easy, or a feeling of comfort',['trouble','tension'],[
 ('She passed the test with {ease}.','no trouble','She passed the test with tension.'),
 ('He moved with {ease} on the stage.','comfort','He moved with trouble on the stage.'),
 ('The soft chair gave me {ease} after work.','comfort','The soft chair gave me trouble after work.')]),
('craft','skill of making','אומנות','a skill of making things well by hand',['luck','noise'],[
 ('Pottery is a traditional {craft}.','handwork','Pottery is a traditional noise.'),
 ('He learned the {craft} from his father.','trade','He learned the noise from his father.'),
 ('The shop sells every kind of {craft}.','handwork','The shop sells every kind of luck.')]),
('stake','sharp post','יתד','a strong pointed stick pushed into the ground',['rope','roof'],[
 ('He drove a {stake} into the ground.','post','He drove a rope into the ground.'),
 ('The tent is tied to a wooden {stake}.','post','The tent is tied to a wooden rope.'),
 ('They put a {stake} next to the young tree.','post','They put a roof next to the young tree.')]),
('offense','crime or insult','עבירה','an act that breaks a rule or law, or that hurts someone',['reward','praise'],[
 ('Stealing is a serious {offense}.','crime','Stealing is a serious reward.'),
 ('Her joke caused {offense} among the guests.','hurt','Her joke caused praise among the guests.'),
 ('This {offense} may cost him his job.','crime','This reward may cost him his job.')]),
('bunch','group of things','צרור','a number of things that are close together or tied together',['piece','pair'],[
 ('She bought a {bunch} of grapes.','group','She bought a pair of grapes.'),
 ('He gave her a {bunch} of flowers.','group','He gave her a pair of flowers.'),
 ('A {bunch} of keys fell on the floor.','group','A piece of keys fell on the floor.')]),
('cluster','small group','אשכול','a small group of similar things close together',['line','single'],[
 ('A {cluster} of stars shone above us.','group','A line of stars shone above us.'),
 ('The houses stood in a tight {cluster}.','group','The houses stood in a tight line.'),
 ('She found a {cluster} of berries.','group','She found a line of berries.')]),
('fragment','small broken piece','שבר','a small piece that has broken off something',['whole','copy'],[
 ('He picked up a {fragment} of glass.','piece','He picked up a copy of glass.'),
 ('The museum has a {fragment} of the vase.','piece','The museum has a whole of the vase.'),
 ('I only heard a {fragment} of the song.','piece','I only heard a whole of the song.')]),
('density','how packed','צפיפות','how closely packed together the parts of something are',['height','speed'],[
 ('The {density} of the city is high.','crowding','The speed of the city is high.'),
 ('Lead has a high {density}.','heaviness','Lead has a high height.'),
 ('We measured the {density} of the liquid.','tightness','We measured the height of the liquid.')]),
]
build(W,'scripts/packBatch131.json')
