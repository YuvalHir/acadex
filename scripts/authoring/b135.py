import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('suspend','stop for a time','להשעות','to stop something for a short time, or to hang it from above',['start','allow'],[
 ('The school will {suspend} the student.', 'dismiss', 'The school will start the student.'),
 ('They had to {suspend} the game because of rain.','pause','They had to start the game because of rain.'),
 ('We can {suspend} the lamp from the ceiling.','hang','We can allow the lamp from the ceiling.')]),
('entitle','give the right','לזכות','to give someone the right to have or do something',['forbid','charge'],[
 ('Being ill can {entitle} you to rest.','allow','Being ill can forbid you to rest.'),
 ('A pass can {entitle} you to enter the park.','allow','A pass can forbid you to enter the park.'),
 ('Age does not {entitle} anyone to be rude.','allow','Age does not charge anyone to be rude.')]),
('maker','one who makes','יצרן','a person or company that makes something',['buyer','user'],[
 ('The {maker} of the watch is Swiss.','builder','The buyer of the watch is Swiss.'),
 ('She is a famous film {maker}.','creator','She is a famous film user.'),
 ('The car {maker} sold more cars this year.','builder','The car buyer sold more cars this year.')]),
('inch','small length','אינץ׳','a small unit of length, about two and a half centimeters',['mile','yard'],[
 ('The snow was one {inch} deep.','tiny bit','The snow was one mile deep.'),
 ('He is taller by one {inch} than me.','tiny bit','He is taller by one mile than me.'),
 ('Move the picture one {inch} to the left.','bit','Move the picture one yard to the left.')]),
('pace','speed of moving','קצב','the speed at which you walk, run or do something',['stop','rest'],[
 ('She walked at a fast {pace}.','speed','She walked at a fast rest.'),
 ('The work moves at a slow {pace}.','speed','The work moves at a slow stop.'),
 ('He could not match the {pace} of the group.', 'speed', 'He could not match the rest of the group.')]),
('western','of the west','מערבי','in or from the west part of a place',['eastern','northern'],[
 ('She lives in the {western} part of town.','west','She lives in the eastern part of town.'),
 ('The {western} wind brought rain.','west','The northern wind brought rain.'),
 ('They crossed the {western} border at night.','west','They crossed the eastern border at night.')]),
('eastern','of the east','מזרחי','in or from the east part of a place',['western','southern'],[
 ('The sun rises in the {eastern} sky.','east','The sun rises in the western sky.'),
 ('He visited the {eastern} coast last year.','east','He visited the southern coast last year.'),
 ('The {eastern} side of the hill is warmer.','east','The southern side of the hill is warmer.')]),
('overseas','in another country','מעבר לים','in or to a country across the sea',['nearby','local'],[
 ('She studies {overseas} this year.','abroad','She studies nearby this year.'),
 ('My brother works {overseas}.','abroad','My brother works nearby.'),
 ('They shipped the goods {overseas}.','abroad','They shipped the goods nearby.')]),
]
build(W,'scripts/packBatch135.json')
