import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('guideline','rule that guides you','הנחיה','a rule or piece of advice that tells you how to do something',['ban','secret'],[
 ('The school follows a safety {guideline}.','rule','The school follows a safety secret.'),
 ('Use this {guideline} when you write.','tip','Use this ban when you write.'),
 ('The new {guideline} says to wash hands.','rule','The new secret says to wash hands.')]),
('luxury','great comfort','יוקרה','great comfort or something expensive that you do not need',['hardship','need'],[
 ('She lives in {luxury} in a big villa.','comfort','She lives in hardship in a big villa.'),
 ('A holiday abroad is a {luxury} for us.','treat','A holiday abroad is a need for us.'),
 ('The hotel offers {luxury} and a spa.','comfort','The hotel offers hardship and a spa.')]),
('adventure','exciting journey','הרפתקה','an exciting experience, often with some danger',['chore','rest'],[
 ('The trip was a great {adventure}.','journey','The trip was a great chore.'),
 ('He loves {adventure} and danger.','excitement','He loves rest and danger.'),
 ('Their summer {adventure} began in Peru.','journey','Their summer chore began in Peru.')]),
('attraction','place people visit','אטרקציה','a place or thing that people like to visit or see',['shop','danger'],[
 ('The tower is the main {attraction} of the city.','sight','The tower is the main shop of the city.'),
 ('Tourists visit every {attraction} in Rome.','sight','Tourists visit every shop in Rome.'),
 ('There was a strong {attraction} between them.','pull','There was a strong danger between them.')]),
('veteran','person with long experience','ותיק','a person with long experience, especially a former soldier',['recruit','child'],[
 ('The {veteran} told us about the war.','old soldier','The recruit told us about the war.'),
 ('He is a {veteran} of three wars.','fighter','He is a child of three wars.'),
 ('Every {veteran} received a medal.','soldier','Every recruit received a medal.')]),
('reflection','image in a mirror','השתקפות','an image that you see in a mirror, glass, or water',['sound','smell'],[
 ('She saw her {reflection} in the window.','mirror image','She saw her sound in the window.'),
 ('The {reflection} in the lake was perfect.','mirror image','The smell in the lake was perfect.'),
 ('Quiet {reflection} helped him decide.','thought','Quiet smell helped him decide.')]),
('confusion','mix-up','בלבול','a state of not understanding or not being clear',['clarity','order'],[
 ('There was {confusion} about the time.','a mix-up','There was clarity about the time.'),
 ('The crowd ran in {confusion}.','panic','The crowd ran in order.'),
 ('The map only added to my {confusion}.','mix-up','The map only added to my clarity.')]),
('happiness','joy','אושר','the feeling of being happy',['sadness','anger'],[
 ('She cried with {happiness}.','joy','She cried with sadness.'),
 ('Money cannot buy {happiness}.','joy','Money cannot buy sadness.'),
 ('His {happiness} was easy to see.','joy','His anger was easy to see.')]),
]
build(W,'scripts/packBatch126.json')
