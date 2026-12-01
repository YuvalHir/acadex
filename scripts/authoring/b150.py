import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('hence','for that reason','לכן','for that reason, as a result',['however','still'],[
 ('She was tired, {hence} she slept early.','so','She was tired, however she slept early.'),
 ('He lost his keys, {hence} he waited outside.','so','He lost his keys, still he waited outside.'),
 ('The road was icy, {hence} we drove slowly.','so','The road was icy, however we drove slowly.')]),
('anymore','any longer','עוד','not any longer, as it was in the past',['often','again'],[
 ('I do not live there {anymore}.','any longer','I do not live there often.'),
 ('She does not call me {anymore}.','any longer','She does not call me again.'),
 ('They do not sell that bread {anymore}.','any longer','They do not sell that bread often.')]),
('firstly','as the first thing','ראשית','as the first of several things',['finally','rarely'],[
 ('I will {firstly} explain the rules.','first','I will finally explain the rules.'),
 ('We must {firstly} check the door.','first','We must rarely check the door.'),
 ('She {firstly} washed the dishes.','first','She finally washed the dishes.')]),
('wherever','in any place','בכל מקום','in any place or every place that',['nowhere','here'],[
 ('Sit {wherever} you like.','anywhere','Sit nowhere you like.'),
 ('He follows her {wherever} she goes.','anywhere','He follows her here she goes.'),
 ('Plant the seeds {wherever} there is sun.','anywhere','Plant the seeds nowhere there is sun.')]),
('faithfully','loyally','בנאמנות','in a loyal way that can be trusted',['rarely','falsely'],[
 ('She served the king {faithfully}.','loyally','She served the king falsely.'),
 ('The dog waited {faithfully} at the door.','loyally','The dog waited rarely at the door.'),
 ('He {faithfully} attends every game.','loyally','He rarely attends every game.')]),
('hello','greeting','שלום','a word you say when you meet someone',['goodbye','sorry'],[
 ('She said {hello} to the neighbor.','hi','She said goodbye to the neighbor.'),
 ('Wave and say {hello} to the guests.','hi','Wave and say sorry to the guests.'),
 ('He answered the phone with a cheerful {hello}.','hi','He answered the phone with a cheerful goodbye.')]),
('altogether','in total','בסך הכל','in total, or completely',['partly','never'],[
 ('The trip cost five hundred dollars {altogether}.','in total','The trip cost five hundred dollars partly.'),
 ('She stopped smoking {altogether}.','completely','She stopped smoking partly.'),
 ('He gave up the idea {altogether}.','completely','He gave up the idea partly.')]),
('hopefully','with hope','בתקווה','in a hopeful way, or I hope that',['sadly','rarely'],[
 ('She waited {hopefully} by the phone.','with hope','She waited sadly by the phone.'),
 ('He looked {hopefully} at the sky.','with hope','He looked sadly at the sky.'),
 ('The boy smiled {hopefully} at his mother.','with hope','The boy smiled sadly at his mother.')]),
]
build(W,'scripts/packBatch150.json')
