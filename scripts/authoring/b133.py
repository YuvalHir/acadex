import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('invent','make something new','להמציא','to make or think of something that did not exist before',['copy','break'],[
 ('She wants to {invent} a new toy.','create','She wants to copy a new toy.'),
 ('Who will {invent} the next phone?','create','Who will break the next phone?'),
 ('Children often {invent} games.','make up','Children often break games.')]),
('consume','use up','לצרוך','to eat, drink or use something',['save','make'],[
 ('The car will {consume} less fuel.','use','The car will save less fuel.'),
 ('We {consume} too much sugar.','eat','We make too much sugar.'),
 ('Big cities {consume} a lot of power.','use up','Big cities save a lot of power.')]),
('possess','own or have','להחזיק','to own or have something',['lack','sell'],[
 ('He does not {possess} a car.','own','He does not lack a car.'),
 ('Few people {possess} such a talent.','have','Few people sell such a talent.'),
 ('She will {possess} the house after the wedding.','own','She will sell the house after the wedding.')]),
('compute','work out with numbers','לחשב','to find an answer by using numbers',['guess','forget'],[
 ('Can you {compute} the total cost?','calculate','Can you guess the total cost?'),
 ('The machine can {compute} the speed.','calculate','The machine can forget the speed.'),
 ('I will {compute} the average now.','calculate','I will forget the average now.')]),
('unite','join together','לאחד','to join together to form one group or whole',['divide','leave'],[
 ('The two clubs will {unite} next year.','join','The two clubs will divide next year.'),
 ('A common goal can {unite} the team.','join','A common goal can divide the team.'),
 ('The country must {unite} against the danger.','join','The country must leave against the danger.')]),
('hypothesis','idea to test','השערה','an idea that is not yet proved but is used as a starting point',['fact','proof'],[
 ('The scientist tested her {hypothesis}.','guess','The scientist tested her fact.'),
 ('His {hypothesis} turned out to be wrong.','guess','His proof turned out to be wrong.'),
 ('We need data to support the {hypothesis}.','guess','We need data to support the fact.')]),
('controversial','causing arguments','שנוי במחלוקת','causing many people to argue or disagree',['popular','calm'],[
 ('It was a {controversial} decision.','disputed','It was a calm decision.'),
 ('The film is very {controversial}.','disputed','The film is very calm.'),
 ('He gave a {controversial} speech.','disputed','He gave a calm speech.')]),
('determination','firm will','נחישות','a strong will to keep trying until you succeed',['doubt','laziness'],[
 ('She showed great {determination}.','firm will','She showed great doubt.'),
 ('His {determination} helped him win.','firm will','His laziness helped him win.'),
 ('The team played with real {determination}.','grit','The team played with real doubt.')]),
]
build(W,'scripts/packBatch133.json')
