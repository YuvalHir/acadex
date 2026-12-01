import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('amino','protein-building','חומצת אמינו','used for a group of acids that join to make proteins',['fatty','sugar'],[
 ('Proteins are made of {amino} acids.','protein-building','Proteins are made of fatty acids.'),
 ('The label lists nine {amino} acids.','protein-building','The label lists nine sugar acids.'),
 ('Your body needs {amino} acids to build muscle.','protein-building','Your body needs fatty acids to build muscle.')]),
('anti','against','נגד','against something',['for','with'],[
 ('He is {anti} war.','against','He is for war.'),
 ('She is {anti} smoking.','against','She is with smoking.'),
 ('Many people are {anti} the new plan.','against','Many people are for the new plan.')]),
('bound','headed','בדרך ל','traveling toward a place',['coming','known'],[
 ('The train is {bound} for Rome.','headed','The train is coming for Rome.'),
 ('The ship was {bound} for Haifa.','headed','The ship was known for Haifa.'),
 ('A flight {bound} for Paris was late.','headed','A flight coming for Paris was late.')]),
('coordinate','organize together','לתאם','to make different people or parts work well together',['cancel','forget'],[
 ('We must {coordinate} our plans.','organize','We must cancel our plans.'),
 ('She will {coordinate} the trip.','organize','She will forget the trip.'),
 ('Teachers {coordinate} the lessons.','organize','Teachers cancel the lessons.')]),
('differential','difference','פער','a difference between two amounts or rates',['rule','bonus'],[
 ('There is a large pay {differential} between them.','gap','There is a large pay bonus between them.'),
 ('The price {differential} is small.','gap','The price rule is small.'),
 ('A wage {differential} remains.','gap','A wage rule remains.')]),
('ex','former partner','לשעבר','a person you used to be in a relationship with',['boss','friend'],[
 ('She met her {ex} at the cafe.','old partner','She met her boss at the cafe.'),
 ('He still talks to his {ex}.','old partner','He still talks to his boss.'),
 ('My {ex} called me last night.','old partner','My friend called me last night.')]),
('founds','sets up','מקים','starts an organization or a town',['closes','sells'],[
 ('She {founds} a new company every year.','sets up','She closes a new company every year.'),
 ('He {founds} schools in poor towns.','sets up','He sells schools in poor towns.'),
 ('The group {founds} a village each spring.','sets up','The group closes a village each spring.')]),
('locus','center point','מוקד','the exact place or point where something is centered',['edge','end'],[
 ('The {locus} of the problem is the kitchen.','center','The edge of the problem is the kitchen.'),
 ('The town is the {locus} of trade.','center','The town is the end of trade.'),
 ('The {locus} of the fire was the roof.','center','The edge of the fire was the roof.')]),
]
build(W,'scripts/packBatch154.json')
