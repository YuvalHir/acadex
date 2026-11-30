import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('proof','evidence that something is true','הוכחה','facts or evidence showing that something is true',['rumor','guess'],[
 ('The police found {proof} of his guilt.','evidence','The police found a rumor of his guilt.'),
 ('She asked for {proof} that the claim was true.','evidence','She asked for a guess that the claim was true.'),
 ('The test gave {proof} that the drug works.','clear evidence','The test gave a rumor that the drug works.')]),
('perception','way of seeing or understanding','תפיסה','the way you notice or understand something',['memory','mistake'],[
 ('Our {perception} of risk changes with age.','view','Our memory of risk changes with age.'),
 ('Her {perception} of the problem was clear.','understanding','Her mistake of the problem was clear.'),
 ('Advertising can change public {perception}.','understanding','Advertising can change public memory.')]),
('disorder','medical condition that disturbs normal function','הפרעה','an illness that stops part of the body or mind from working normally',['cure','habit'],[
 ('He suffers from a serious {disorder}.','medical problem','He suffers from a serious habit.'),
 ('The {disorder} affects the nervous system.','medical condition','The habit affects the nervous system.'),
 ('Doctors treated the rare {disorder}.','medical condition','Doctors treated the rare habit.')]),
('demonstration','showing how something works','הדגמה','an act of showing clearly how something works or is done',['rumor','lecture'],[
 ('The teacher gave a {demonstration} of the experiment.','clear showing','The teacher gave a rumor of the experiment.'),
 ('We watched a {demonstration} of baking.','clear showing','We watched a lecture on baking.'),
 ('The {demonstration} made the idea easy to understand.','clear showing','The lecture made the idea easy to understand.')]),
('substance','type of material','חומר','a particular type of matter with fixed qualities',['shape','color'],[
 ('The {substance} is poisonous.','material','The shape is poisonous.'),
 ('Water is a common {substance}.','type of material','Water is a common color.'),
 ('Scientists tested the unknown {substance}.','material','Scientists tested the unknown shape.')]),
('harm','damage or injury','נזק','damage or injury caused to a person or thing',['benefit','help'],[
 ('The chemicals can cause {harm} to fish.','damage','The chemicals can cause benefit to fish.'),
 ('He meant no {harm}.','damage','He meant no help.'),
 ('Smoking does great {harm} to the lungs.','damage','Smoking does great benefit to the lungs.')]),
('exposure','being in contact with something harmful or new','חשיפה','the state of being in contact with something, often something harmful',['protection','absence'],[
 ('Long {exposure} to the sun is dangerous.','contact','Long protection to the sun is dangerous.'),
 ('Early {exposure} helps children learn.','contact with languages','Early absence helps children learn.'),
 ('Constant {exposure} damages hearing.','contact with loud noise','Constant protection damages hearing.')]),
('formation','process of coming into being','היווצרות','the process by which something takes shape',['collapse','removal'],[
 ('The {formation} of the canyon took millions of years.','process of taking shape','The collapse of the canyon took millions of years.'),
 ('Scientists study the {formation} of stars.','process of taking shape','Scientists study the removal of stars.'),
 ('The {formation} of habits takes time.','forming','The collapse of habits takes time.')]),
('establishment','act of setting up','הקמה','the act of starting or creating something that will last',['closure','delay'],[
 ('The {establishment} of the school was in 1950.','setting up','The closure of the school was in 1950.'),
 ('The {establishment} of the company took two years.','starting','The delay of the company took two years.'),
 ('They celebrated the {establishment} of the town.','founding','They celebrated the closure of the town.')]),
('tendency','habit of tending to do something','נטייה','a likely behavior or direction that happens often',['exception','decision'],[
 ('His {tendency} is to arrive late.','usual habit','His decision is to arrive late.'),
 ('The {tendency} is to forget names.','usual habit','The exception is to forget names.'),
 ('Her {tendency} is to worry too much.','usual habit','Her decision is to worry too much.')]),
('penalty','punishment for breaking a rule','עונש','a punishment given for breaking a law or rule',['reward','warning'],[
 ('The {penalty} for speeding is a fine.','punishment','The reward for speeding is a fine.'),
 ('The team received a heavy {penalty}.','punishment','The team received a heavy reward.'),
 ('Late payment carries a {penalty}.','punishment','Late payment carries a warning.')]),
('counsel','advice','ייעוץ','advice or guidance given to someone',['order','silence'],[
 ('She sought {counsel} from a friend.','advice','She sought silence from a friend.'),
 ('He gave wise {counsel} to the young.','advice','He gave wise order to the young.'),
 ('The leader asked for {counsel} before deciding.','advice','The leader asked for silence before deciding.')]),
]
build(W,'scripts/packBatch84.json')
