import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('electric','powered by power lines','חשמלי','using or worked by electricity',['manual','solar'],[
 ('She bought one {electric} car.','plug-in','She bought one manual car.'),
 ('He plays the {electric} guitar.','plug-in','He plays the manual guitar.'),
 ('This heater is {electric}.','plug-in','This heater is manual.')]),
('racial','of human groups','גזעי','related to the groups people are divided into by skin color or origin',['personal','local'],[
 ('The school fights {racial} hate.','race-based','The school fights personal hate.'),
 ('They talked about {racial} fairness.','race-based','They talked about local fairness.'),
 ('There was {racial} tension in the town.','race-based','There was local tension in the town.')]),
('mere','nothing more than','בלבד','nothing more or better than what is stated',['great','main'],[
 ('He won by a {mere} inch.','tiny','He won by a great inch.'),
 ('It cost a {mere} ten dollars.','tiny','It cost a main ten dollars.'),
 ('The {mere} thought of it scares me.','very','The main thought of it scares me.')]),
('rear','at the back','אחורי','at or near the back of something',['front','top'],[
 ('Sit in the {rear} seat of the car.','back','Sit in the front seat of the car.'),
 ('The {rear} door was open.','back','The top door was open.'),
 ('He parked at the {rear} of the building.','back','He parked at the front of the building.')]),
('nowhere','not any place','בשום מקום','not in or to any place',['somewhere','everywhere'],[
 ('I have {nowhere} to go tonight.','no place','I have somewhere to go tonight.'),
 ('The lost dog was {nowhere} to be found.', 'not anywhere', 'The lost dog was everywhere to be found.'),
 ('There is {nowhere} to sit in this room.','no place','There is somewhere to sit in this room.')]),
('beside','next to','ליד','at the side of someone or something',['behind','above'],[
 ('She sat {beside} her mother.','next to','She sat behind her mother.'),
 ('The shop is {beside} the bank.','next to','The shop is above the bank.'),
 ('He put the bag {beside} the door.','near','He put the bag behind the door.')]),
('alongside','together with','לצד','next to or together with someone or something',['against','without'],[
 ('The boat sailed {alongside} the ship.','next to','The boat sailed against the ship.'),
 ('She worked {alongside} her father.','together with','She worked without her father.'),
 ('Please stay {alongside} me.','next to','Please stay against me.')]),
('whenever','at any time that','בכל פעם ש','at any time or every time that something happens',['never','once'],[
 ('Call me {whenever} you want.','any time','Call me never you want.'),
 ('She smiles {whenever} he enters.','every time','She smiles once he enters.'),
 ('Come {whenever} you are free.','any time','Come never you are free.')]),
]
build(W,'scripts/packBatch136.json')
