import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('transformation','complete change','שינוי מוחלט','a complete change in form or appearance',['repetition','decline'],[
 ('The city went through a total {transformation}.','complete change','The city went through a total repetition.'),
 ('Her {transformation} from shy girl to leader amazed us.','complete change','Her repetition from shy girl to leader amazed us.'),
 ('The {transformation} of the old factory into a museum took years.','complete change','The decline of the old factory into a museum took years.')]),
('translation','text changed into another language','תרגום','a text or speech changed from one language into another',['original','summary'],[
 ('I read the English {translation} of the novel.','version in another language','I read the English original of the novel.'),
 ('Her {translation} of the poem was beautiful.','version in another language','Her summary of the poem was beautiful.'),
 ('Machine {translation} is improving fast.','changing into another language','Machine summary is improving fast.')]),
('transmission','sending from one place to another','שידור','the act of sending something from one person or place to another',['blockage','storage'],[
 ('Doctors worry about the {transmission} of the virus.','spread','Doctors worry about the blockage of the virus.'),
 ('The radio {transmission} was clear.','signal','The radio blockage was clear.'),
 ('The car needs a new {transmission}.','gear system','The car needs a new storage.')]),
('trauma','deep emotional shock','טראומה','a deep emotional shock caused by a very bad experience',['comfort','joy'],[
 ('The war left her with deep {trauma}.','emotional shock','The war left her with deep comfort.'),
 ('The child suffered {trauma} after the accident.','emotional shock','The child suffered joy after the accident.'),
 ('Therapy helps people recover from {trauma}.','emotional shock','Therapy helps people recover from joy.')]),
('unity','state of being joined as one','אחדות','the state of being joined together as one',['division','conflict'],[
 ('The coach asked for team {unity}.','togetherness','The coach asked for team division.'),
 ('The speech called for national {unity}.','togetherness','The speech called for national conflict.'),
 ('Their {unity} made them strong.','togetherness','Their division made them strong.')]),
('usage','way something is used','שימוש','the way or amount in which something is used',['absence','price'],[
 ('The dictionary explains word {usage}.','way of using','The dictionary explains word absence.'),
 ('Water {usage} rose in summer.','amount used','Water price rose in summer.'),
 ('The app tracks your daily {usage}.','amount used','The app tracks your daily price.')]),
('utility','usefulness','תועלת','the quality of being useful',['uselessness','beauty'],[
 ('The tool has great {utility} in the kitchen.','usefulness','The tool has great uselessness in the kitchen.'),
 ('The {utility} of the plan is clear.','usefulness','The beauty of the plan is clear.'),
 ('Engineers judge a design by its {utility}.','usefulness','Engineers judge a design by its beauty.')]),
('validity','being logically or legally acceptable','תקפות','the quality of being true, correct or legally acceptable',['doubt','mistake'],[
 ('The court questioned the {validity} of the contract.','legal soundness','The court questioned the doubt of the contract.'),
 ('Tests confirmed the {validity} of the results.','correctness','Tests confirmed the mistake of the results.'),
 ('Nobody doubts the {validity} of her claim.','soundness','Nobody doubts the mistake of her claim.')]),
('variability','tendency to change often','שונות','the quality of changing often or having many differences',['stability','sameness'],[
 ('Weather {variability} makes farming hard.','changeability','Weather stability makes farming hard.'),
 ('The data show high {variability}.','changeability','The data show high sameness.'),
 ('Scientists measured the {variability} of the signal.','changeability','Scientists measured the stability of the signal.')]),
('vector','quantity with size and direction','וקטור','a quantity in math that has both size and direction',['color','sound'],[
 ('Force is a {vector}.','quantity with direction','Force is a color.'),
 ('The student drew each {vector} as an arrow.','quantity with direction','The student drew each sound as an arrow.'),
 ('Add the second {vector} to find the total.','quantity with direction','Add the second color to find the total.')]),
('velocity','speed in a direction','מהירות','the speed of something in a particular direction',['weight','color'],[
 ('The ball hit the wall at high {velocity}.','speed','The ball hit the wall at high weight.'),
 ('The {velocity} of the wind increased.','speed','The weight of the wind increased.'),
 ('Scientists measured the {velocity} of the planet.','speed','Scientists measured the color of the planet.')]),
('virtue','good quality of character','סגולה','a good quality in a person, such as honesty',['vice','weakness'],[
 ('Patience is a great {virtue}.','good quality','Patience is a great vice.'),
 ('She values honesty as a {virtue}.','good quality','She values honesty as a vice.'),
 ('Kindness is the greatest {virtue}.','good quality','Kindness is the greatest vice.')]),
]
build(W,'scripts/packBatch106.json')
