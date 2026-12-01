import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('composite','made of parts','מורכב','made of several different parts or materials',['pure','single'],[
 ('The boat is made of one {composite} material.','mixed','The boat is made of one pure material.'),
 ('This is one {composite} picture of three photos.','combined','This is one single picture of three photos.'),
 ('The team built the {composite} wing.','mixed','The team built the pure wing.')]),
('conceptual','of ideas','מושגי','related to ideas rather than to real things',['physical','practical'],[
 ('The artist makes {conceptual} work.', 'idea-based', 'The artist makes physical work.'),
 ('It was only one {conceptual} design.', 'idea-based', 'It was only one practical design.'),
 ('They discussed the {conceptual} side of the plan.', 'idea-based', 'They discussed the practical side of the plan.')]),
('conditional','depending on something','מותנה','depending on something else happening first',['final','free'],[
 ('She got one {conditional} offer from the school.', 'provisional', 'She got one final offer from the school.'),
 ('The deal is {conditional} on a good test.', 'dependent', 'The deal is free on a good test.'),
 ('We use the {conditional} form in English.','if-then','We use the final form in English.')]),
('evolutionary','of slow change','אבולוציוני','related to the slow change of living things over time',['sudden','fixed'],[
 ('Darwin explained the {evolutionary} process.','slow-change','Darwin explained the sudden process.'),
 ('She studies {evolutionary} biology.','slow-change','She studies fixed biology.'),
 ('There was one {evolutionary} advantage to being tall.','slow-change','There was one fixed advantage to being tall.')]),
('exponential','growing faster and faster','אקספוננציאלי','growing faster and faster as it gets bigger',['slow','steady'],[
 ('The virus showed {exponential} growth.','runaway','The virus showed slow growth.'),
 ('The graph has one {exponential} curve.','steep','The graph has one steady curve.'),
 ('We saw {exponential} change in one year.','runaway','We saw steady change in one year.')]),
('fetal','of an unborn baby','עוברי','related to a baby that is still growing inside the mother',['adult','newborn'],[
 ('The doctor checked the {fetal} heartbeat.','unborn','The doctor checked the adult heartbeat.'),
 ('The baby was in the {fetal} position.','curled','The baby was in the newborn position.'),
 ('She read about {fetal} growth.','unborn','She read about adult growth.')]),
('integral','needed as a part','אינטגרלי','being an essential part of a whole',['extra','minor'],[
 ('Music is {integral} to the festival.','central','Music is extra to the festival.'),
 ('She is one {integral} part of the team.','needed','She is one minor part of the team.'),
 ('Trust is {integral} to friendship.','central','Trust is minor to friendship.')]),
('incumbent','currently holding office','מכהן','holding an official job or position now',['former','future'],[
 ('The {incumbent} mayor wants to run again.','sitting','The former mayor wants to run again.'),
 ('The {incumbent} senator won the election.','sitting','The former senator won the election.'),
 ('He is the {incumbent} champion.','present','He is the future champion.')]),
]
build(W,'scripts/packBatch143.json')
