import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('flexibility','ability to change or bend easily','גמישות','the ability to change easily or to bend without breaking',['rigidity','weakness'],[
 ('The job offers great {flexibility}.','freedom to adjust','The job offers great rigidity.'),
 ('Yoga improves your {flexibility}.','ability to bend','Yoga improves your rigidity.'),
 ('The plan needs more {flexibility}.','freedom to adjust','The plan needs more rigidity.')]),
('formulation','way something is put into words or made','ניסוח','the way an idea is expressed or a mixture is prepared',['collapse','repetition'],[
 ('The {formulation} of the law was careful.','wording','The collapse of the law was careful.'),
 ('The new {formulation} of the drug works faster.','recipe','The new repetition of the drug works faster.'),
 ('Her {formulation} of the question was clear.','wording','Her repetition of the question was clear.')]),
('fringe','outer edge','שוליים','the outer edge of an area or group',['center','core'],[
 ('They live on the {fringe} of the city.','outer edge','They live on the center of the city.'),
 ('The party is a small {fringe} group.','outer edge','The party is a small core group.'),
 ('The {fringe} of the forest was quiet.','outer edge','The core of the forest was quiet.')]),
('fusion','joining of things into one','היתוך','the process of joining two or more things into one',['division','removal'],[
 ('The {fusion} of two cultures created new music.','joining','The division of two cultures created new music.'),
 ('The restaurant serves {fusion} food.','mixed','The restaurant serves division food.'),
 ('Nuclear {fusion} powers the sun.','joining of atoms','Nuclear removal powers the sun.')]),
('generalization','broad statement from few cases','הכללה','a broad statement based on only a few examples',['detail','fact'],[
 ('He made a hasty {generalization}.','broad claim','He made a hasty detail.'),
 ('Avoid a careless {generalization}.','broad claim','Avoid a careless detail.'),
 ('The {generalization} ignores the exceptions.','broad claim','The detail ignores the exceptions.')]),
('gradient','rate of slope','שיפוע','the degree to which a surface slopes up or down',['plateau','valley'],[
 ('The road has a steep {gradient}.','slope','The road has a steep plateau.'),
 ('Cyclists dislike a steep {gradient}.','slope','Cyclists dislike a steep valley.'),
 ('The {gradient} of the hill is gentle.','slope','The valley of the hill is gentle.')]),
('identification','proving who someone is','זיהוי','the act of showing or proving who someone or what something is',['disguise','confusion'],[
 ('The guard asked for {identification}.','proof of who you are','The guard asked for disguise.'),
 ('Early {identification} of the problem saved time.','recognizing','Early confusion of the problem saved time.'),
 ('The police helped with the {identification} of the body.','recognizing','The police helped with the disguise of the body.')]),
('ideology','set of beliefs about society','אידיאולוגיה','a set of ideas and beliefs held by a group or party',['fact','habit'],[
 ('The party follows a strict {ideology}.','set of beliefs','The party follows a strict habit.'),
 ('His {ideology} shaped his politics.','set of beliefs','His fact shaped his politics.'),
 ('Each {ideology} offers a view of society.','set of beliefs','Each fact offers a view of society.')]),
('impulse','sudden urge to act','דחף','a sudden strong wish to do something',['plan','habit'],[
 ('She bought the dress on {impulse}.','sudden urge','She bought the dress on plan.'),
 ('He resisted the {impulse} to shout.','sudden urge','He resisted the plan to shout.'),
 ('Her first {impulse} was to run.','sudden urge','Her first habit was to run.')]),
('indicator','sign that shows something','מדד','a sign or number that shows the state of something',['cause','result'],[
 ('Prices are a key {indicator} of inflation.','sign','Prices are a key cause of inflation.'),
 ('Fever is a common {indicator} of infection.','sign','Fever is a common result of infection.'),
 ('The {indicator} showed that sales were falling.','sign','The result showed that sales were falling.')]),
('indifference','lack of interest','אדישות','a lack of interest or concern',['concern','enthusiasm'],[
 ('He met the news with {indifference}.','lack of interest','He met the news with concern.'),
 ('Their {indifference} hurt her feelings.','lack of interest','Their enthusiasm hurt her feelings.'),
 ('Public {indifference} slowed the reform.','lack of interest','Public enthusiasm slowed the reform.')]),
('goods','things for sale','סחורות','items that are made or grown to be sold',['services','debts'],[
 ('The shop sells household {goods}.','items for sale','The shop sells household services.'),
 ('Trucks deliver the {goods} to stores.','items for sale','Trucks deliver the debts to stores.'),
 ('Tax on imported {goods} rose.','items for sale','Tax on imported debts rose.')]),
]
build(W,'scripts/packBatch97.json')
