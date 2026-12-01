import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('diversity','wide variety','גיוון','a wide range of different people or things',['sameness','shortage'],[
 ('The school values {diversity}.','variety','The school values sameness.'),
 ('There is great {diversity} in the city.','variety','There is great shortage in the city.'),
 ('Forests have a rich {diversity} of plants.','variety','Forests have a rich sameness of plants.')]),
('dimensional','of size or space','ממדי','related to the size or space of something',['musical','emotional'],[
 ('The {dimensional} data is in centimeters.', 'measurement', 'The musical data is in centimeters.'),
 ('Check the {dimensional} limits of the box.', 'size', 'Check the musical limits of the box.'),
 ('She studied {dimensional} analysis.', 'measurement', 'She studied emotional analysis.')]),
('epidemiology','study of disease spread','אפידמיולוגיה','the study of how a disease spreads in a population',['surgery','cooking'],[
 ('She teaches {epidemiology} at the university.','disease study','She teaches surgery at the university.'),
 ('He works in {epidemiology} and public health.','disease study','He works in cooking and public health.'),
 ('Good {epidemiology} helped stop the outbreak.','disease study','Good surgery helped stop the outbreak.')]),
('headquarter','base of a company','מטה','to give a company or group its main office in a place',['close','sell'],[
 ('They plan to {headquarter} the firm in Haifa.','base','They plan to close the firm in Haifa.'),
 ('The group will {headquarter} its staff in Rome.','base','The group will sell its staff in Rome.'),
 ('Many banks {headquarter} their offices downtown.','base','Many banks close their offices downtown.')]),
('situate','put in a place','למקם','to put something in a particular place or position',['remove','hide'],[
 ('They will {situate} the school near the park.','place','They will remove the school near the park.'),
 ('We should {situate} the desk by the window.','place','We should hide the desk by the window.'),
 ('Architects {situate} each house to catch the sun.','place','Architects remove each house to catch the sun.')]),
('coronary','of the heart','כלילי','related to the heart or the blood vessels around it',['lung','brain'],[
 ('He had a {coronary} problem last year.','heart','He had a lung problem last year.'),
 ('The nurse checked his {coronary} health.','heart','The nurse checked his brain health.'),
 ('Exercise lowers {coronary} risk.','heart','Exercise lowers brain risk.')]),
('differentiation','telling apart','הבחנה','the act of seeing or showing how things are different',['mixing','copy'],[
 ('The test allows {differentiation} between the two.', 'distinction', 'The test allows mixing between the two.'),
 ('Clear {differentiation} helps the brand.','contrast','Clear copy helps the brand.'),
 ('Cells go through {differentiation} as they grow.', 'specialization', 'Cells go through mixing as they grow.')]),
('factorial','math product','פקטוריאלי','the number you get by multiplying a whole number by all smaller whole numbers down to one',['sum','root'],[
 ('The {factorial} of four is twenty-four.','multiplied total','The sum of four is twenty-four.'),
 ('Students computed the {factorial} of five.','multiplied total','Students computed the root of five.'),
 ('The {factorial} grows very fast.','multiplied total','The sum grows very fast.')]),
]
build(W,'scripts/packBatch148.json')
