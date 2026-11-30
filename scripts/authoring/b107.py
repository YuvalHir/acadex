import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('solar','from the sun','סולארי','coming from or powered by the sun',['lunar','nuclear'],[
 ('The roof has {solar} panels.','sun','The roof has lunar panels.'),
 ('A {solar} eclipse darkened the sky.','sun','A lunar eclipse darkened the sky.'),
 ('The house runs on {solar} energy.','sun','The house runs on nuclear energy.')]),
('soluble','able to dissolve','מסיס','able to be dissolved in a liquid',['solid','harmful'],[
 ('Sugar is {soluble} in water.','able to dissolve','Sugar is solid in water.'),
 ('This powder is {soluble} in hot tea.','able to dissolve','This powder is harmful in hot tea.'),
 ('Salt is {soluble}, but sand is not.','able to dissolve','Salt is solid, but sand is not.')]),
('stabilize','make steady','לייצב','to make something steady and not likely to change or fall',['shake','destroy'],[
 ('The doctors worked to {stabilize} the patient.','make steady','The doctors worked to shake the patient.'),
 ('A good plan will {stabilize} the economy.','make steady','A good plan will destroy the economy.'),
 ('We need to {stabilize} the shelf first.','make steady','We need to shake the shelf first.')]),
('standardize','make all the same','לתקנן','to make things the same so that they follow one set of rules',['divide','decorate'],[
 ('The school wants to {standardize} its tests.','make all the same','The school wants to divide its tests.'),
 ('They plan to {standardize} the size of the boxes.','make all the same','They plan to decorate the size of the boxes.'),
 ('It is hard to {standardize} every process.','make all the same','It is hard to divide every process.')]),
('statistical','using numbers about many cases','סטטיסטי','using numbers collected about many people or things',['personal','magical'],[
 ('The report includes {statistical} data.','number','The report includes personal data.'),
 ('She ran a {statistical} test on the results.','number','She ran a magical test on the results.'),
 ('There is a {statistical} link between the two.','number','There is a magical link between the two.')]),
('subjective','based on feelings','סובייקטיבי','based on personal feelings or opinions, not on facts',['factual','measured'],[
 ('Taste in music is {subjective}.','based on feelings','Taste in music is factual.'),
 ('That was a {subjective} judgment.','based on feelings','That was a measured judgment.'),
 ('Beauty is often {subjective}.','based on feelings','Beauty is often factual.')]),
('superior','better','עליון','better or higher in quality or rank',['inferior','equal'],[
 ('This phone is {superior} to the old one.','better','This phone is inferior to the old one.'),
 ('He was promoted to a {superior} position.','higher','He was promoted to an equal position.'),
 ('She felt {superior} to her classmates.','better','She felt inferior to her classmates.')]),
('surgical','of an operation on the body','ניתוחי','relating to surgery, or done very carefully and exactly',['medical','simple'],[
 ('The nurse wore a {surgical} mask.','hospital','The nurse wore a medical mask.'),
 ('He needs {surgical} treatment for his knee.','hospital','He needs simple treatment for his knee.'),
 ('The team prepared the {surgical} tools.','hospital','The team prepared the simple tools.')]),
('sustainable','able to continue','בר קיימא','able to continue for a long time without harming the environment',['harmful','temporary'],[
 ('The town wants {sustainable} farming.','able to continue','The town wants harmful farming.'),
 ('This pace is not {sustainable}.','able to continue','This pace is not temporary.'),
 ('They build {sustainable} homes from wood.','able to continue','They build temporary homes from wood.')]),
('synthetic','made by people, not natural','סינתטי','made by people from chemicals, not found in nature',['natural','ancient'],[
 ('The jacket is made of {synthetic} fabric.','man-made','The jacket is made of natural fabric.'),
 ('Nylon is a {synthetic} material.','man-made','Nylon is a natural material.'),
 ('The drink has {synthetic} flavors.','man-made','The drink has ancient flavors.')]),
('systematic','done in an orderly way','שיטתי','done carefully, step by step, following a clear plan',['random','careless'],[
 ('She made a {systematic} search of the room.','step-by-step','She made a random search of the room.'),
 ('The police did a {systematic} check of every house.','step-by-step','The police did a careless check of every house.'),
 ('We need a {systematic} approach to the problem.','step-by-step','We need a random approach to the problem.')]),
('temporal','of time','זמני','relating to time',['spatial','eternal'],[
 ('The book explains the {temporal} order of events.','time-related','The book explains the spatial order of events.'),
 ('There is a {temporal} gap between the two events.','time-related','There is a spatial gap between the two events.'),
 ('The study looks at {temporal} changes.','time-related','The study looks at eternal changes.')]),
]
build(W,'scripts/packBatch107.json')
