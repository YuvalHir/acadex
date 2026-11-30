import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('analogy','comparison that explains an idea','אנלוגיה','a comparison between two things that helps explain an idea',['definition','summary'],[
 ('The teacher used a clear {analogy} to explain electricity.','helpful comparison','The teacher used a clear definition to explain electricity.'),
 ('His {analogy} made the idea easy to understand.','helpful comparison','His summary made the idea easy to understand.'),
 ('She drew a clear {analogy} between the heart and a pump.','comparison','She drew a clear summary between the heart and a pump.')]),
('acceleration','increase in speed','האצה','the rate at which something gets faster',['delay','stop'],[
 ('The car has fast {acceleration}.','speeding up','The car has fast delay.'),
 ('The {acceleration} pushed me back in my seat.','speeding up','The stop pushed me back in my seat.'),
 ('The {acceleration} of growth surprised everyone.','speeding up','The delay of growth surprised everyone.')]),
('accuracy','being exactly correct','דיוק','the quality of being exactly correct',['error','speed'],[
 ('The {accuracy} of the data is very high.','exact correctness','The error of the data is very high.'),
 ('She checked the report for {accuracy}.','exact correctness','She checked the report for error.'),
 ('Scientists value {accuracy} above all.','being exactly right','Scientists value speed above all.')]),
('adaptation','change to fit new conditions','הסתגלות','a change that helps something fit new conditions',['collapse','refusal'],[
 ('Their quick {adaptation} saved the company.','change to fit new conditions','Their quick collapse saved the company.'),
 ('The animal showed a clever {adaptation} to the cold.','useful change','The animal showed a clever refusal to the cold.'),
 ('Every {adaptation} takes time.','change to new conditions','Every refusal takes time.')]),
('admission','act of letting someone in','קבלה','the act of letting someone enter a place or join a school',['rejection','exit'],[
 ('She applied for {admission} to the university.','permission to enter','She applied for rejection to the university.'),
 ('Free {admission} to the museum starts today.','entry','Free exit to the museum starts today.'),
 ('His {admission} to the school pleased his parents.','acceptance','His rejection from the school pleased his parents.')]),
('adolescent','young person between child and adult','מתבגר','a young person who is no longer a child but not yet an adult',['infant','senior'],[
 ('Every {adolescent} faces big changes.','teenager','Every infant faces big changes.'),
 ('The {adolescent} struggled at school.','teenager','The infant struggled at school.'),
 ('The doctor treats each {adolescent} with care.','young teenager','The doctor treats each senior with care.')]),
('algebra','math using letters for numbers','אלגברה','a kind of math that uses letters to stand for numbers',['poetry','geography'],[
 ('She is studying {algebra} this year.','math with letters','She is studying poetry this year.'),
 ('He finds {algebra} difficult.','math with letters','He finds geography difficult.'),
 ('The teacher explained {algebra} slowly.','math with letters','The teacher explained geography slowly.')]),
('alliance','agreement to work together','ברית','a formal agreement between groups to work together',['conflict','rivalry'],[
 ('The two countries formed a strong {alliance}.','partnership','The two countries formed a strong conflict.'),
 ('Their {alliance} lasted decades.','partnership','Their rivalry lasted decades.'),
 ('The {alliance} protected both nations.','partnership','The rivalry protected both nations.')]),
('allocation','sharing out of resources','הקצאה','the act of giving out money or resources for a purpose',['theft','waste'],[
 ('The {allocation} of funds was fair.','sharing out','The theft of funds was fair.'),
 ('The {allocation} of rooms took an hour.','sharing out','The waste of rooms took an hour.'),
 ('She approved the {allocation} of money to schools.','sharing out','She approved the waste of money to schools.')]),
('agriculture','farming','חקלאות','the science and practice of farming',['mining','fishing'],[
 ('Modern {agriculture} feeds the world.','farming','Modern mining feeds the world.'),
 ('The country depends on {agriculture}.','farming','The country depends on mining.'),
 ('Local {agriculture} uses machines.','farming','Local fishing uses machines.')]),
('acidic','containing acid','חומצי','having the sharp, sour qualities of an acid',['sweet','salty'],[
 ('The soil is {acidic}.','full of acid','The soil is sweet.'),
 ('Lemon juice is {acidic}.','sour like an acid','Lemon juice is sweet.'),
 ('The lake water became {acidic}.','full of acid','The lake water became salty.')]),
('accumulation','gradual build-up','הצטברות','a slow increase in the amount of something over time',['loss','removal'],[
 ('The {accumulation} of snow blocked the road.','build-up','The loss of snow blocked the road.'),
 ('The {accumulation} of wealth took years.','gradual gathering','The loss of wealth took years.'),
 ('Scientists measured the {accumulation} of dust.','build-up','Scientists measured the removal of dust.')]),
]
build(W,'scripts/packBatch88.json')
