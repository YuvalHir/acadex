import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('grandmother','mother of a parent','סבתא','the mother of your mother or father',['uncle','neighbor'],[
 ('My {grandmother} bakes bread every Friday.','grandma','My uncle bakes bread every Friday.'),
 ('She visits her {grandmother} on Sundays.','grandma','She visits her neighbor on Sundays.'),
 ('The {grandmother} told us a story.','grandma','The uncle told us a story.')]),
('tourism','travel business','תיירות','the business of taking care of people who travel for fun',['farming','mining'],[
 ('The island makes money from {tourism}.','travel business','The island makes money from farming.'),
 ('Our town depends on {tourism}.','visitors','Our town depends on mining.'),
 ('Hotels grow when {tourism} grows.','travel','Hotels grow when mining grows.')]),
('civilian','person not in the army','אזרח','a person who is not in the army or police',['soldier','pilot'],[
 ('The police helped a {civilian} cross the road.','non-soldier','The police helped a pilot cross the road.'),
 ('The {civilian} left the city before the battle.','resident','The pilot left the city before the battle.'),
 ('After the war he lived as a {civilian}.','regular person','After the war he lived as a soldier.')]),
('interior','inside part','פנים','the inside part of something',['outside','roof'],[
 ('The {interior} of the house is warm.','inside','The outside of the house is warm.'),
 ('She painted the {interior} of the car.','inside','She painted the roof of the car.'),
 ('The {interior} of the cave was dark.','inside','The outside of the cave was dark.')]),
('destruction','complete ruin','הרס','the act of breaking something so badly that it cannot be used',['repair','building'],[
 ('The storm caused great {destruction}.','ruin','The storm caused great repair.'),
 ('We saw the {destruction} after the earthquake.','ruin','We saw the repair after the earthquake.'),
 ('Fire brought {destruction} to the forest.','damage','Fire brought repair to the forest.')]),
('stability','steadiness','יציבות','the state of being steady and not likely to change',['chaos','danger'],[
 ('The country needs {stability}.','calm','The country needs chaos.'),
 ('A wide base gives the table {stability}.','steadiness','A wide base gives the table chaos.'),
 ('Jobs bring {stability} to families.','security','Jobs bring danger to families.')]),
('motivate','inspire to act','להניע','to make someone want to do something',['bore','scare'],[
 ('A good coach can {motivate} the team.','inspire','A good coach can bore the team.'),
 ('Rewards {motivate} children to study.','encourage','Rewards scare children to study.'),
 ('Music helps {motivate} me to exercise.','inspire','Music helps scare me to exercise.')]),
('embarrass','make feel ashamed','לבייש','to make someone feel shy, silly, or ashamed in front of others',['praise','comfort'],[
 ('Do not {embarrass} your sister in public.','shame','Do not praise your sister in public.'),
 ('His mistake will {embarrass} him.','shame','His mistake will praise him.'),
 ('Loud singing can {embarrass} teenagers.','make shy','Loud singing can comfort teenagers.')]),
]
build(W,'scripts/packBatch119.json')
