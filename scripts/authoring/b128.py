import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('scope','range','היקף','the range of things that a plan or subject covers',['cost','end'],[
 ('The {scope} of the project is wide.','range','The cost of the project is wide.'),
 ('That question is outside the {scope} of this class.','range','That question is outside the end of this class.'),
 ('They want to widen the {scope} of the study.','range','They want to widen the cost of the study.')]),
('random','without a pattern','אקראי','done or chosen without any plan or pattern',['careful','fixed'],[
 ('She picked a {random} number.','mixed','She picked a fixed number.'),
 ('The test used {random} groups.','mixed','The test used fixed groups.'),
 ('It was a {random} meeting on the street.','chance','It was a careful meeting on the street.')]),
('orange','fruit and color','כתום','a round fruit, or the color between red and yellow',['lemon','purple'],[
 ('He ate one {orange} for lunch.','citrus fruit','He ate one lemon for lunch.'),
 ('The sky turned {orange} at sunset.','fiery','The sky turned purple at sunset.'),
 ('She wore a bright {orange} shirt.','fiery','She wore a bright purple shirt.')]),
('weigh','find how heavy','לשקול','to find out how heavy something is',['paint','fold'],[
 ('Please {weigh} the box before posting it.','check the weight of','Please paint the box before posting it.'),
 ('I {weigh} myself every Monday.','check the weight of','I fold myself every Monday.'),
 ('We must {weigh} the good and the bad.','compare','We must paint the good and the bad.')]),
('supplement','extra addition','תוסף','something added to make a thing complete or better',['loss','copy'],[
 ('She takes a vitamin {supplement}.','extra','She takes a vitamin loss.'),
 ('The paper has a Sunday {supplement}.','extra part','The paper has a Sunday copy.'),
 ('This is a {supplement} to the main text.','extra part','This is a loss to the main text.')]),
('adjustment','small change','התאמה','a small change made to improve something',['mistake','repair'],[
 ('The seat needs a small {adjustment}.','change','The seat needs a small mistake.'),
 ('He made some {adjustment} to the plan.','change','He made some mistake to the plan.'),
 ('A quick {adjustment} fixed the sound.','change','A quick mistake fixed the sound.')]),
('probability','chance','הסתברות','how likely it is that something will happen',['proof','habit'],[
 ('There is a high {probability} of rain.','chance','There is a high proof of rain.'),
 ('The {probability} of winning is low.','chance','The habit of winning is low.'),
 ('We studied {probability} in math class.','chance','We studied proof in math class.')]),
('uncertainty','not knowing','אי ודאות','a state of not being sure about something',['trust','proof'],[
 ('There is great {uncertainty} about the future.','doubt','There is great proof about the future.'),
 ('She waited in {uncertainty} for the results.','doubt','She waited in trust for the results.'),
 ('His {uncertainty} was easy to see.','doubt','His proof was easy to see.')]),
]
build(W,'scripts/packBatch128.json')
