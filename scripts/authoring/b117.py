import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('discharge','let someone or something go','לשחרר','to let a person or thing leave or flow out',['admit','trap'],[
 ('The hospital will {discharge} the patient today.','send home','The hospital will admit the patient today.'),
 ('The factory may {discharge} waste into the river.','release','The factory may trap waste into the river.'),
 ('The judge will {discharge} the jury.','dismiss','The judge will trap the jury.')]),
('discrete','separate and distinct','נפרד','separate and clearly different from other things',['joined','blurry'],[
 ('The data has three {discrete} groups.','separate','The data has three joined groups.'),
 ('Each {discrete} unit works alone.','separate','Each joined unit works alone.'),
 ('Treat them as {discrete} problems.','separate','Treat them as blurry problems.')]),
('flux','constant change','שטף','a state of continuous change or movement',['calm','stillness'],[
 ('The country is in a state of {flux}.','change','The country is in a state of calm.'),
 ('Prices are in constant {flux}.','change','Prices are in constant stillness.'),
 ('The magnetic {flux} through the coil grew.','flow','The magnetic calm through the coil grew.')]),
('ion','charged atom','יון','an atom or molecule that has an electric charge',['cell','rock'],[
 ('Each {ion} carries an electric charge.','charged atom','Each rock carries an electric charge.'),
 ('The {ion} moved toward the negative plate.','charged atom','The cell moved toward the negative plate.'),
 ('Sodium forms a positive {ion}.','charged atom','Sodium forms a positive rock.')]),
('receptor','cell sensor','קולטן','a part of a cell or nerve that detects a signal',['wall','bone'],[
 ('Each {receptor} on the cell detects a signal.','sensor','Each wall on the cell detects a signal.'),
 ('The nose has a {receptor} for smell.','sensor','The nose has a bone for smell.'),
 ('The drug attaches to the {receptor}.','sensor','The drug attaches to the wall.')]),
('replication','making a copy','שכפול','the act of making an exact copy of something',['repair','erasing'],[
 ('DNA {replication} happens before a cell divides.','copying','DNA repair happens before a cell divides.'),
 ('Other labs confirmed the {replication} of the result.','copying','Other labs confirmed the erasing of the result.'),
 ('Virus {replication} is very fast.','copying','Virus erasing is very fast.')]),
('primer','first coat of paint','תחל','a first layer of paint put on before the main color',['brush','ladder'],[
 ('Apply a {primer} before painting the wall.','base coat','Apply a brush before painting the wall.'),
 ('The {primer} dried in an hour.','base coat','The ladder dried in an hour.'),
 ('This {primer} covers old stains.','base coat','This brush covers old stains.')]),
('statistics','study of numbers and data','סטטיסטיקה','the science of collecting and studying numbers and data',['poems','recipes'],[
 ('She studies {statistics} at university.','number science','She studies recipes at university.'),
 ('The {statistics} were collected last year.','figures','The poems were collected last year.'),
 ('Baseball fans love {statistics}.','number facts','Baseball fans love recipes.')]),
]
build(W,'scripts/packBatch117.json')
