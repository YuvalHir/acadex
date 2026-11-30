import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('aggregate','total of all parts','כולל','formed by adding many parts together into a total',['single','partial'],[
 ('The team won on the {aggregate} score.','combined','The team won on the single score.'),
 ('The {aggregate} cost was ten thousand dollars.','total','The partial cost was ten thousand dollars.'),
 ('They looked at the {aggregate} data from all schools.','combined','They looked at the partial data from all schools.')]),
('adaptive','able to adjust','מסתגל','able to change to fit new conditions',['fixed','fragile'],[
 ('The {adaptive} species survived the cold.','flexible','The fixed species survived the cold.'),
 ('The school uses {adaptive} software for learning.','flexible','The school uses fixed software for learning.'),
 ('Humans are very {adaptive} creatures.','flexible','Humans are very fragile creatures.')]),
('aesthetic','about beauty','אסתטי','relating to beauty and how things look',['useful','cheap'],[
 ('The {aesthetic} value of the painting is high.','beauty','The useful value of the painting is high.'),
 ('She has a fine {aesthetic} sense.','beauty','She has a fine cheap sense.'),
 ('The design is both practical and {aesthetic}.','beautiful','The design is both practical and cheap.')]),
('amplitude','height of a wave','משרעת','the greatest distance a wave moves from its middle',['length','speed'],[
 ('The {amplitude} of the sound wave was small.','height','The length of the sound wave was small.'),
 ('A bigger {amplitude} makes a louder sound.','height','A bigger speed makes a louder sound.'),
 ('The {amplitude} of the swing decreased.','size','The speed of the swing decreased.')]),
('approximation','rough guess','קירוב','a result that is close to the exact one but not exact',['proof','fact'],[
 ('This number is only an {approximation}.','estimate','This number is only a proof.'),
 ('The {approximation} was close enough for our needs.','rough guess','The fact was close enough for our needs.'),
 ('Pi is often used as an {approximation} of the circle ratio.','estimate','Pi is often used as a proof of the circle ratio.')]),
('array','large neat group','מערך','a large and well-ordered group of things',['gap','single'],[
 ('The shop sells a wide {array} of cheeses.','range','The shop sells a wide gap of cheeses.'),
 ('An {array} of lights covered the stage.','arrangement','A gap of lights covered the stage.'),
 ('The menu offers a huge {array} of dishes.','range','The menu offers a huge gap of dishes.')]),
('articulate','good at saying things clearly','רהוט','able to put thoughts into clear words',['mumbling','silent'],[
 ('She is very {articulate} in meetings.','clear in speech','She is very silent in meetings.'),
 ('The {articulate} speaker won the debate.','clear','The mumbling speaker won the debate.'),
 ('He was too nervous to be {articulate}.','clear','He was too nervous to be silent.')]),
('audio','of sound','שמע','relating to recorded or broadcast sound',['visual','silent'],[
 ('The {audio} quality of the call was poor.','sound','The visual quality of the call was poor.'),
 ('She listens to {audio} books on the bus.','sound','She listens to visual books on the bus.'),
 ('The {audio} file is five minutes long.','sound','The silent file is five minutes long.')]),
('axiom','basic rule everyone accepts','אקסיומה','a statement accepted as true without proof',['theory','guess'],[
 ('It is an {axiom} that a line has no width.','accepted rule','It is a theory that a line has no width.'),
 ('The whole proof rests on one {axiom}.','basic rule','The whole proof rests on one guess.'),
 ('Doctors follow the {axiom} that patients come first.','basic rule','Doctors follow the guess that patients come first.')]),
('bacterial','caused by germs','חיידקי','relating to or caused by tiny living things called bacteria',['viral','chemical'],[
 ('He has a {bacterial} infection in his throat.','germ','He has a viral infection in his throat.'),
 ('Doctors gave her a {bacterial} test.','germ','Doctors gave her a chemical test.'),
 ('The cheese contains {bacterial} cultures.','germ','The cheese contains chemical cultures.')]),
('behavioral','about how someone acts','התנהגותי','relating to the way a person or animal acts',['physical','legal'],[
 ('The child has a {behavioral} problem at school.','conduct','The child has a physical problem at school.'),
 ('She studies {behavioral} science.','conduct','She studies legal science.'),
 ('The dog needs {behavioral} training.','conduct','The dog needs physical training.')]),
('breakdown','failure of something working','התמוטטות','the failure of a machine, a plan, or a system',['repair','success'],[
 ('The {breakdown} of the talks upset everyone.','failure','The success of the talks upset everyone.'),
 ('A {breakdown} on the highway caused a long delay.','failure','A repair on the highway caused a long delay.'),
 ('The {breakdown} of costs shows where the money goes.','list','The repair of costs shows where the money goes.')]),
]
build(W,'scripts/packBatch114.json')
