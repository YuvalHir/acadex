import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('narrative','story that is told','סיפור','a spoken or written account of connected events',['recipe','map'],[
 ('The writer used a simple {narrative}.','story','The writer used a simple recipe.'),
 ('Her {narrative} kept us interested.','story','Her recipe kept us interested.'),
 ('The book tells a sad {narrative} of war.','story','The book tells a sad map of war.')]),
('championship','contest for the top title','אליפות','a contest to decide who is the best',['breakfast','lesson'],[
 ('Our team won the {championship}.','title','Our team won the lesson.'),
 ('The {championship} starts on Saturday.','big contest','The lesson starts on Saturday.'),
 ('She dreams of winning a {championship}.','title','She dreams of winning a breakfast.')]),
('cooperation','working together','שיתוף פעולה','the act of working together toward the same goal',['conflict','silence'],[
 ('Success needs {cooperation}.','teamwork','Success needs conflict.'),
 ('Thank you for your {cooperation}.','help','Thank you for your silence.'),
 ('The two countries work in {cooperation}.','partnership','The two countries work in silence.')]),
('inquiry','careful questioning','בירור','a formal question or search for facts',['answer','order'],[
 ('The police started the {inquiry} into the fire.','investigation','The police started the answer into the fire.'),
 ('Her {inquiry} about the price got no reply.','question','Her order about the price got no reply.'),
 ('The school held a public {inquiry}.','review','The school held a public order.')]),
('limitation','thing that limits','מגבלה','a rule, fact, or weakness that limits what can be done',['freedom','gift'],[
 ('The software has one big {limitation}.','weakness','The software has one big gift.'),
 ('There is no {limitation} on speech here.','limit','There is no freedom on speech here.'),
 ('His shyness was a {limitation} at work.','handicap','His shyness was a gift at work.')]),
('regulate','control by rules','להסדיר','to control something by rules or by a system',['ignore','break'],[
 ('The government will {regulate} the price of milk.','control','The government will ignore the price of milk.'),
 ('The heart helps {regulate} blood flow.','manage','The heart helps break blood flow.'),
 ('Thermostats {regulate} the heat in a room.','adjust','Thermostats ignore the heat in a room.')]),
('trigger','set off','להפעיל','to cause something to start or happen',['stop','prevent'],[
 ('Peanuts can {trigger} an allergy.','set off','Peanuts can stop an allergy.'),
 ('The smoke will {trigger} the alarm.','set off','The smoke will prevent the alarm.'),
 ('Stress may {trigger} headaches.','cause','Stress may prevent headaches.')]),
('bless','ask for holy protection','לברך','to ask a god to protect or favor someone or something',['curse','ignore'],[
 ('The priest will {bless} the new house.','make holy','The priest will curse the new house.'),
 ('May God {bless} you and your family.','protect','May God curse you and your family.'),
 ('Grandma will {bless} the children before the trip.','protect','Grandma will curse the children before the trip.')]),
]
build(W,'scripts/packBatch120.json')
