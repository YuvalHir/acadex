import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('linguistic','of language','לשוני','related to language or the study of languages',['musical','visual'],[
 ('She has great {linguistic} skill.','language','She has great musical skill.'),
 ('The class covers {linguistic} theory.','language','The class covers visual theory.'),
 ('There are many {linguistic} groups in the city.','language','There are many visual groups in the city.')]),
('philosophical','of deep thought','פילוסופי','related to the study of big questions about life and knowledge',['practical','funny'],[
 ('They had a {philosophical} talk about time.','deep','They had a funny talk about time.'),
 ('He is quite {philosophical} about losing.','calm','He is quite practical about losing.'),
 ('It is a {philosophical} question.','deep','It is a funny question.')]),
('photographic','of photos','צילומי','related to taking or looking at photos',['musical','written'],[
 ('He has one {photographic} memory.','picture-perfect','He has one written memory.'),
 ('She bought some {photographic} paper.','photo','She bought some written paper.'),
 ('The shop sells {photographic} equipment.','photo','The shop sells musical equipment.')]),
('physically','in body','פיזית','in a way that relates to the body',['mentally','never'],[
 ('She is {physically} very strong.', 'body-wise', 'She is mentally very strong.'),
 ('He was {physically} sick after the trip.', 'body-wise', 'He was never sick after the trip.'),
 ('It is {physically} impossible to lift.', 'body-wise', 'It is mentally impossible to lift.')]),
('physiological','of body functions','פיזיולוגי','related to how living bodies work',['emotional','social'],[
 ('Sleep is a basic {physiological} need.','body','Sleep is a basic emotional need.'),
 ('The test shows {physiological} changes.','body','The test shows social changes.'),
 ('They study the {physiological} effects of cold.','body','They study the emotional effects of cold.')]),
('politically','in government terms','פוליטית','in a way that relates to government and power',['socially','rarely'],[
 ('The country is {politically} stable.','government-wise','The country is socially stable.'),
 ('She is {politically} active.','government-wise','She is rarely active.'),
 ('He is {politically} careful.','government-wise','He is socially careful.')]),
('positively','in a good way','בחיוב','in a good, helpful or hopeful way',['badly','rarely'],[
 ('She responded {positively} to the news.','well','She responded badly to the news.'),
 ('The test came back {positively}.', 'in a good way', 'The test came back badly.'),
 ('Think {positively} about the future.','well','Think badly about the future.')]),
('traditionally','by old custom','באופן מסורתי','in the way that has been done for a long time',['newly','rarely'],[
 ('Bread is {traditionally} baked on Friday.', 'customarily', 'Bread is newly baked on Friday.'),
 ('The dish is {traditionally} served cold.', 'customarily', 'The dish is newly served cold.'),
 ('Women {traditionally} wore white dresses.', 'customarily', 'Women newly wore white dresses.')]),
]
build(W,'scripts/packBatch140.json')
