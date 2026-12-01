import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('motivation','reason to act','מוטיבציה','the reason or drive that makes you want to do something',['laziness','result'],[
 ('She lost her {motivation} to study.','drive','She lost her laziness to study.'),
 ('Money was his only {motivation}.','reason','Money was his only result.'),
 ('The coach gave the team new {motivation}.','drive','The coach gave the team new laziness.')]),
('biological','of living things','ביולוגי','related to living things and how they live',['chemical','legal'],[
 ('She studies the {biological} processes of plants.','life','She studies the legal processes of plants.'),
 ('He met his {biological} father last year.','birth','He met his legal father last year.'),
 ('The lab tests for {biological} danger.','living','The lab tests for legal danger.')]),
('flexible','easy to bend or change','גמיש','able to bend easily or change when needed',['rigid','heavy'],[
 ('This wire is very {flexible}.','bendy','This wire is very rigid.'),
 ('My boss has {flexible} hours.','changeable','My boss has rigid hours.'),
 ('Gymnasts need to be very {flexible}.','bendy','Gymnasts need to be very heavy.')]),
('experimental','used to test','ניסיוני','used to test new ideas or ways of doing things',['proven','common'],[
 ('The lab built one {experimental} plane.','test','The lab built one proven plane.'),
 ('It is still in the {experimental} stage.','testing','It is still in the proven stage.'),
 ('She tried one {experimental} drug.','test','She tried one proven drug.')]),
('institutional','of big organizations','מוסדי','of or about a big organization such as a school or bank',['private','personal'],[
 ('The city faces {institutional} problems.','system','The city faces private problems.'),
 ('He lived in {institutional} care.','group','He lived in personal care.'),
 ('There is {institutional} support for artists.','group','There is personal support for artists.')]),
('functional','able to work','פונקציונלי','working properly or made to be useful',['broken','pretty'],[
 ('The old machine is still {functional}.','working','The old machine is still broken.'),
 ('The room is simple but {functional}.','practical','The room is simple but pretty.'),
 ('Is the elevator {functional} today?','working','Is the elevator broken today?')]),
('structural','of how it is built','מבני','related to the way something is built or put together',['cosmetic','tiny'],[
 ('The bridge has {structural} damage.','building','The bridge has cosmetic damage.'),
 ('They found a {structural} problem.','building','They found a cosmetic problem.'),
 ('We need {structural} changes to the plan.','basic','We need cosmetic changes to the plan.')]),
('theoretical','based on ideas','תיאורטי','based on ideas and not on real experience',['practical','real'],[
 ('This is only {theoretical} talk.','idea','This is only practical talk.'),
 ('She works in {theoretical} physics.','idea','She works in practical physics.'),
 ('The risk is {theoretical} for now.','possible','The risk is real for now.')]),
]
build(W,'scripts/packBatch130.json')
