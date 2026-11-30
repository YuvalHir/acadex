import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('representation','way of showing or speaking for','ייצוג','the way someone or something is shown, or speaking for others',['absence','copy'],[
 ('The film gives an honest {representation} of village life.','picture','The film gives an honest absence of village life.'),
 ('Workers demanded fair {representation} in the company.','voice','Workers demanded fair absence in the company.'),
 ('The map is a simple {representation} of the city.','picture','The map is a simple copy of the city.')]),
('retail','selling goods to the public','קמעונאות','the selling of goods to ordinary customers in shops',['mining','farming'],[
 ('She works in {retail}.','selling goods to the public','She works in mining.'),
 ('Many people work in {retail}.','shop selling','Many people work in mining.'),
 ('The {retail} industry employs millions.','shop-selling','The farming industry employs millions.')]),
('equivalent','equal in value or meaning','שווה ערך','equal in amount, value or meaning to something else',['opposite','smaller'],[
 ('One mile is {equivalent} to 1.6 kilometers.','equal','One mile is opposite to 1.6 kilometers.'),
 ('The two answers are {equivalent}.','equal in value','The two answers are opposite.'),
 ('This coin is {equivalent} to two of those.','equal','This coin is smaller to two of those.')]),
('input','information or effort put into something','קלט','information, ideas or effort that you give to help something',['output','result'],[
 ('We welcome your {input} on the plan.','ideas and advice','We welcome your output on the plan.'),
 ('The computer needs more {input}.','information','The computer needs more output.'),
 ('Her {input} improved the design.','help and ideas','Her result improved the design.')]),
('meter','unit of length','מטר','a unit of length equal to one hundred cm',['gram','liter'],[
 ('The pool is a full {meter} deep.','hundred cm','The pool is a full liter deep.'),
 ('The rope is a full {meter} long.','hundred cm','The rope is a full gram long.'),
 ('The table is a full {meter} wide.','hundred cm','The table is a full liter wide.')]),
('mode','way of doing something','מצב','a particular way of operating or doing something',['result','cause'],[
 ('The phone has a silent {mode}.','way of working','The phone has a silent result.'),
 ('Walking is a slow {mode} of travel.','way','Walking is a slow cause of travel.'),
 ('The machine switched to a safe {mode}.','way of working','The machine switched to a safe cause.')]),
('agricultural','related to farming','חקלאי','connected with growing crops and raising animals',['industrial','urban'],[
 ('The region is mostly {agricultural}.','farming','The region is mostly industrial.'),
 ('The land is {agricultural}.','used for farming','The land is urban.'),
 ('Their work is {agricultural}.','about farming','Their work is industrial.')]),
('conventional','following accepted customs','מקובל','based on what is usual, traditional or widely accepted',['unusual','modern'],[
 ('Her views are quite {conventional}.','traditional','Her views are quite unusual.'),
 ('The design is {conventional}.','ordinary and traditional','The design is unusual.'),
 ('His approach is {conventional}.','traditional','His approach is unusual.')]),
('venture','risky new business project','מיזם','a new business or project that involves risk',['routine','habit'],[
 ('The company began a new {venture}.','risky business project','The company began a new routine.'),
 ('Their joint {venture} failed.','risky business project','Their joint habit failed.'),
 ('It was an exciting {venture} for the team.','new project','It was an exciting habit for the team.')]),
('stroke','sudden damage to the brain','שבץ','a sudden illness in which blood stops reaching part of the brain',['cold','headache'],[
 ('Her grandfather had a {stroke}.','sudden brain illness','Her grandfather had a cold.'),
 ('The {stroke} affected his speech.','sudden brain illness','The headache affected his speech.'),
 ('Doctors treated him after the {stroke}.','sudden brain illness','Doctors treated him after the cold.')]),
('evolution','slow change over time','התפתחות','the slow change and development of something over a long time',['collapse','stability'],[
 ('The {evolution} of language takes centuries.','slow change','The collapse of language takes centuries.'),
 ('Scientists study the {evolution} of species.','slow development','Scientists study the stability of species.'),
 ('The {evolution} of technology is fast.','steady development','The stability of technology is fast.')]),
('possession','something that you own','רכוש','something that a person owns or holds',['gift','debt'],[
 ('The ring is her most valuable {possession}.','thing she owns','The ring is her most valuable debt.'),
 ('Fire destroyed his only {possession}.','prized item','Fire destroyed his only debt.'),
 ('The car is my favorite {possession}.','thing I own','The car is my favorite gift.')]),
]
build(W,'scripts/packBatch86.json')
