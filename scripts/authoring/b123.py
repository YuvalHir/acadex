import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('constraint','limit','אילוץ','something that limits what you can do',['freedom','option'],[
 ('Lack of money is a big {constraint}.','limit','Lack of money is a big freedom.'),
 ('The budget places a {constraint} on the project.','limit','The budget places a freedom on the project.'),
 ('Time was our main {constraint}.','limit','Time was our main option.')]),
('allege','claim without proof','לטעון','to say that someone did something wrong, without proof',['prove','deny'],[
 ('Police {allege} that he stole the car.','claim','Police deny that he stole the car.'),
 ('Some people {allege} the election was unfair.','claim','Some people prove the election was unfair.'),
 ('They {allege} that the company lied.','claim','They deny that the company lied.')]),
('liability','legal responsibility','אחריות','legal responsibility for harm or debt, or a person or thing that causes trouble',['profit','gift'],[
 ('The company accepted {liability} for the accident.','blame','The company accepted profit for the accident.'),
 ('A slow computer is a {liability} for a student.','burden','A slow computer is a gift for a student.'),
 ('The owner has no {liability} for stolen bags.','responsibility','The owner has no gift for stolen bags.')]),
('implementation','putting into action','יישום','the act of putting a plan or idea into action',['cancellation','planning'],[
 ('The {implementation} of the new rules begins in May.','launch','The cancellation of the new rules begins in May.'),
 ('Slow {implementation} frustrated the managers.','rollout','Slow cancellation frustrated the managers.'),
 ('Careful {implementation} of the plan saved money.','rollout','Careful cancellation of the plan saved money.')]),
('composition','piece of writing or music','יצירה','a piece of music or writing that someone has created',['recipe','map'],[
 ('The pianist played her own {composition}.','piece','The pianist played her own recipe.'),
 ('The student wrote a short {composition} about summer.','essay','The student wrote a short recipe about summer.'),
 ("Mozart's {composition} still sounds fresh.",'music',"Mozart's map still sounds fresh.")]),
('connector','thing that joins','מחבר','a thing that joins two parts together',['gap','wall'],[
 ('Use a {connector} to join the two cables.','link','Use a wall to join the two cables.'),
 ('The {connector} between the buildings is a glass bridge.','link','The wall between the buildings is a glass bridge.'),
 ('The plug is a small {connector}.','joiner','The plug is a small gap.')]),
('depress','make very sad','לדכא','to make someone feel very sad',['cheer','excite'],[
 ('Bad news can {depress} anyone.','sadden','Bad news can cheer anyone.'),
 ('The long winter began to {depress} her.','sadden','The long winter began to cheer her.'),
 ('Rainy weather may {depress} people.','sadden','Rainy weather may excite people.')]),
('bias','unfair leaning','הטיה','an unfair liking for one side over another',['fairness','honesty'],[
 ('The judge showed no {bias} toward either side.','favoritism','The judge showed no fairness toward either side.'),
 ('The test has a {bias} against younger students.','slant','The test has a fairness against younger students.'),
 ('Reporters must avoid {bias}.','favoritism','Reporters must avoid fairness.')]),
]
build(W,'scripts/packBatch123.json')
