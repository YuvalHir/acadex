import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('aerosol','spray in a can','תרסיס','a can that sprays tiny drops into the air, or the spray itself',['liquid','powder'],[
 ('She used one {aerosol} to kill the flies.','spray can','She used one liquid to kill the flies.'),
 ('Do not burn the empty {aerosol}.','spray can','Do not burn the empty powder.'),
 ('The {aerosol} filled the room with perfume.','spray','The powder filled the room with perfume.')]),
('antiquity','ancient times','עת העתיקה','the distant past, especially the time of ancient Greece and Rome',['future','present'],[
 ('The statue is from {antiquity}.','ancient times','The statue is from the future.'),
 ('He studies the heroes of {antiquity}.','ancient times','He studies the heroes of the present.'),
 ('The city was famous in {antiquity}.','ancient times','The city was famous in the present.')]),
('binary','made of two parts','בינארי','using only two numbers, 0 and 1, or having two parts',['single','decimal'],[
 ('Computers use a {binary} code.','two-number','Computers use a decimal code.'),
 ('The scientist studied a {binary} star.','two-part','The scientist studied a single star.'),
 ('This is a {binary} choice: yes or no.','two-way','This is a single choice: yes or no.')]),
('dioxide','compound with two oxygens','דו חמצני','a chemical made of one other atom and two oxygen atoms',['water','metal'],[
 ('Plants take in carbon {dioxide}.','two-oxygen gas','Plants take in carbon water.'),
 ('Cars give off carbon {dioxide}.','two-oxygen gas','Cars give off carbon metal.'),
 ('The lab measured the carbon {dioxide} level.','two-oxygen gas','The lab measured the carbon metal level.')]),
('dissection','cutting apart to study','ניתוח','the careful cutting apart of a body or plant to study it',['repair','growth'],[
 ('The class watched the frog {dissection}.', 'autopsy', 'The class watched the frog repair.'),
 ('One {dissection} showed how the heart works.', 'autopsy', 'One repair showed how the heart works.'),
 ('She was nervous before the {dissection}.', 'autopsy', 'She was nervous before the growth.')]),
('deflection','change of direction','סטייה','a change in the direction of something that hits or passes something',['impact','speed'],[
 ('The {deflection} of the ball surprised the goalkeeper.','bounce','The impact of the ball surprised the goalkeeper.'),
 ('Light shows a small {deflection} near a star.','bending','Light shows a small speed near a star.'),
 ('The wall caused a sharp {deflection}.','turn','The wall caused a sharp impact.')]),
('diffusion','spreading out','דיפוזיה','the slow spread of something such as a gas or an idea',['collection','loss'],[
 ('The {diffusion} of smell filled the house.','spread','The collection of smell filled the house.'),
 ('Oxygen moves by {diffusion}.','slow spreading','Oxygen moves by loss.'),
 ('The {diffusion} of new ideas is quick.','spread','The loss of new ideas is quick.')]),
('conduction','passing of heat','הולכה','the passing of heat or electricity through a material',['storage','source'],[
 ('Metal is good at heat {conduction}.', 'transfer', 'Metal is good at heat storage.'),
 ('The {conduction} of electricity needs a wire.', 'transfer', 'The source of electricity needs a wire.'),
 ('The pan warms by {conduction}.','direct contact','The pan warms by storage.')]),
]
build(W,'scripts/packBatch137.json')
