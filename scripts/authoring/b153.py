import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('gay','attracted to same sex','הומו','attracted to people of the same sex',['straight','young'],[
 ('He told his family he is {gay}.','attracted to men','He told his family he is straight.'),
 ('They support {gay} rights.','same-sex','They support young rights.'),
 ('A {gay} couple moved in next door.','same-sex','A young couple moved in next door.')]),
('god','divine being','אלוהים','a being that people worship and believe made the world',['king','hero'],[
 ('Many people pray to {god}.','the creator','Many people pray to the king.'),
 ('They believe in one {god}.','divine being','They believe in one hero.'),
 ('The Greeks had a {god} of the sea.','divine ruler','The Greeks had a king of the sea.')]),
('vice','bad habit','מידה רעה','a bad habit or a weakness in someone\u2019s character',['skill','talent'],[
 ('Gambling was his greatest {vice}.','bad habit','Gambling was his greatest skill.'),
 ('Greed is a {vice}.','bad habit','Greed is a talent.'),
 ('Her only {vice} is chocolate.','bad habit','Her only talent is chocolate.')]),
('abortion','ending a pregnancy','הפלה','a medical act that ends a pregnancy before the baby is born',['surgery','adoption'],[
 ('The law allows {abortion} in some cases.','ending a pregnancy','The law allows adoption in some cases.'),
 ('Doctors discussed {abortion} with her.','ending a pregnancy','Doctors discussed surgery with her.'),
 ('A debate about {abortion} began.','ending a pregnancy','A debate about adoption began.')]),
('damn','care','קללה','a small amount, used in the phrase "not give a damn"',['prize','gift'],[
 ('He did not give a {damn} about the rules.','care','He did not give a prize about the rules.'),
 ('She does not give a {damn} what they think.','care','She does not give a gift what they think.'),
 ('This old coat is not worth a {damn}.','bit','This old coat is not worth a gift.')]),
('pro','paid expert','מקצוען','a person who does something as a paid job, not as a hobby',['rookie','fan'],[
 ('He is a {pro} golfer.','paid','He is a rookie golfer.'),
 ('The coach is a real {pro}.','expert','The coach is a real fan.'),
 ('She joined the {pro} tour last year.','paid','She joined the rookie tour last year.')]),
('alright','okay','בסדר','okay or fine',['terrible','broken'],[
 ('Is everything {alright}?','okay','Is everything terrible?'),
 ('I feel {alright} today.','okay','I feel terrible today.'),
 ('The food was {alright}.','okay','The food was broken.')]),
('sexuality','attraction type','נטייה מינית','the way a person feels attraction to others',['religion','age'],[
 ('He is open about his {sexuality}.','orientation','He is open about his religion.'),
 ('The class discussed human {sexuality}.','sexual nature','The class discussed human religion.'),
 ('Her {sexuality} is private.','orientation','Her age is private.')]),
]
build(W,'scripts/packBatch153.json')
