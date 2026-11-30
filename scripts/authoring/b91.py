import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('competence','ability to do something well','כשירות','the ability to do something well or properly',['clumsiness','laziness'],[
 ('Her {competence} impressed the manager.','skill','Her clumsiness impressed the manager.'),
 ('He showed great {competence} in his work.','skill','He showed great laziness in his work.'),
 ('Doctors must prove their {competence}.','ability','Doctors must prove their laziness.')]),
('complication','extra problem that makes things harder','סיבוך','a new problem that makes a situation more difficult',['solution','benefit'],[
 ('The surgery had a serious {complication}.','extra problem','The surgery had a serious solution.'),
 ('The delay was a major {complication}.','extra problem','The delay was a major benefit.'),
 ('Each new rule adds one more {complication}.','extra problem','Each new rule adds one more benefit.')]),
('comprehension','understanding of what is read or heard','הבנה','the ability to understand something',['confusion','memory'],[
 ('Reading {comprehension} improves with practice.','understanding','Reading confusion improves with practice.'),
 ('The test checks listening {comprehension}.','understanding','The test checks listening memory.'),
 ('His {comprehension} of the text was poor.','understanding','His memory of the text was poor.')]),
('consensus','general agreement','קונצנזוס','agreement among all the people in a group',['dispute','majority'],[
 ('The committee reached a {consensus}.','general agreement','The committee reached a dispute.'),
 ('There is no {consensus} on the issue.','general agreement','There is no dispute on the issue.'),
 ('Scientists share a {consensus} about climate change.','general agreement','Scientists share a dispute about climate change.')]),
('consent','permission to do something','הסכמה','permission to do something, or agreement to it',['refusal','demand'],[
 ('She gave her {consent} to the surgery.','permission','She gave her refusal to the surgery.'),
 ('You need written {consent} from your parents.','permission','You need written refusal from your parents.'),
 ('Nothing happens without their {consent}.','permission','Nothing happens without their demand.')]),
('conservation','protection of nature','שימור','the protection of nature and natural resources',['destruction','pollution'],[
 ('Water {conservation} is important in dry places.','saving','Water destruction is important in dry places.'),
 ('The group works on wildlife {conservation}.','protection','The group works on wildlife destruction.'),
 ('Energy {conservation} lowers your bills.','saving','Energy pollution lowers your bills.')]),
('consumption','using up of goods or energy','צריכה','the amount of something that is used, eaten or bought',['production','storage'],[
 ('Energy {consumption} rose last year.','use','Energy production rose last year.'),
 ('The car has low fuel {consumption}.','use','The car has low fuel storage.'),
 ('Sugar {consumption} should be limited.','eating and drinking','Sugar storage should be limited.')]),
('contradiction','statement that conflicts with another','סתירה','a difference between two statements that cannot both be true',['agreement','proof'],[
 ('There is a clear {contradiction} in his story.','conflict','There is a clear agreement in his story.'),
 ('Her words were a direct {contradiction} of the facts.','conflict','Her words were a direct proof of the facts.'),
 ('The report contains one {contradiction}.','conflicting statement','The report contains one agreement.')]),
('controversy','public disagreement','מחלוקת','a long public argument about something',['agreement','celebration'],[
 ('The new law caused great {controversy}.','public argument','The new law caused great agreement.'),
 ('The film sparked {controversy}.','public argument','The film sparked celebration.'),
 ('The {controversy} lasted for months.','public argument','The celebration lasted for months.')]),
('corruption','dishonest use of power','שחיתות','dishonest behavior by people in power',['honesty','loyalty'],[
 ('The mayor was charged with {corruption}.','dishonest behavior','The mayor was charged with honesty.'),
 ('Widespread {corruption} harms the economy.','dishonest behavior','Widespread loyalty harms the economy.'),
 ('The police fought {corruption} in the city.','dishonest behavior','The police fought loyalty in the city.')]),
('dilemma','hard choice between two options','דילמה','a situation in which you must choose between two bad options',['solution','opportunity'],[
 ('She faced a difficult {dilemma}.','hard choice','She faced a difficult solution.'),
 ('The {dilemma} kept him awake.','hard choice','The solution kept him awake.'),
 ('This is a real {dilemma} for the company.','hard choice','This is a real opportunity for the company.')]),
('disadvantage','unfavorable condition','חיסרון','something that makes your situation worse than others',['advantage','benefit'],[
 ('Being short is a {disadvantage} in basketball.','drawback','Being short is a benefit in basketball.'),
 ('The main {disadvantage} is the cost.','drawback','The main advantage is the cost.'),
 ('He started the race at a {disadvantage}.','weaker position','He started the race at a benefit.')]),
]
build(W,'scripts/packBatch91.json')
