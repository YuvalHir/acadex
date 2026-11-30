import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("clone","perfect copy of a living thing","שיבוט","a living thing made in a lab that is an exact copy of another",["parent","neighbor"],[
 ("The scientists made the {clone} in a lab.","perfect copy of a living thing","The scientists made the parent in a lab."),
 ("The {clone} has the same genes as the original.","perfect copy of a living thing","The neighbor has the same genes as the original."),
 ("Dolly was the first {clone}.","perfect copy of a living thing","Dolly was the first neighbor.")]),
("algorithm","step-by-step method for solving a problem","אלגוריתם","a set of steps that a computer follows to solve a problem",["alphabet","calendar"],[
 ("The computer follows the {algorithm}.","step-by-step method for solving a problem","The computer follows the alphabet."),
 ("She wrote the {algorithm} for sorting numbers.","step-by-step method for solving a problem","She wrote the calendar for sorting numbers."),
 ("The {algorithm} finds the shortest road.","step-by-step method for solving a problem","The alphabet finds the shortest road.")]),
("interviewer","person who asks questions","מראיין","a person who asks someone questions, for example for a job",["patient","customer"],[
 ("The {interviewer} asked about his experience.","person who asks questions","The patient asked about his experience."),
 ("She smiled at the {interviewer}.","person who asks questions","She smiled at the customer."),
 ("The {interviewer} wrote notes.","person who asks questions","The customer wrote notes.")]),
("urine","yellow liquid the body gets rid of","שתן","the yellow liquid that the body gets rid of",["milk","juice"],[
 ("The doctor tested his {urine}.","yellow liquid the body gets rid of","The doctor tested his milk."),
 ("She gave a sample of {urine}.","yellow liquid the body gets rid of","She gave a sample of juice."),
 ("The nurse collected the {urine}.","yellow liquid the body gets rid of","The nurse collected the milk.")]),
("architecture","art of designing buildings","ארכיטקטורה","the art and study of designing buildings",["farming","cooking"],[
 ("She studies {architecture} at university.","art of designing buildings","She studies farming at university."),
 ("He loves old {architecture}.","art of designing buildings","He loves old cooking."),
 ("The city is known for its {architecture}.","art of designing buildings","The city is known for its cooking.")]),
("illustration","picture in a book","איור","a picture in a book or magazine that explains or decorates the text",["sentence","index"],[
 ("Look at the {illustration} on page five.","picture in a book","Look at the sentence on page five."),
 ("The artist drew the {illustration}.","picture in a book","The artist drew the index."),
 ("The book has a colorful {illustration}.","picture in a book","The book has a colorful index.")]),
("portion","amount of food served to one person","מנה","an amount of food that is served to one person",["plate","fork"],[
 ("He ate a small {portion}.","amount of food served to one person","He ate a small plate."),
 ("The {portion} was too big.","amount of food served to one person","The fork was too big."),
 ("She shared her {portion} with me.","amount of food served to one person","She shared her plate with me.")]),
("stain","dirty mark that is hard to remove","כתם","a dirty mark that is hard to remove",["hole","scratch"],[
 ("There is a {stain} on my shirt.","dirty mark that is hard to remove","There is a hole on my shirt."),
 ("She could not remove the {stain}.","dirty mark that is hard to remove","She could not remove the scratch."),
 ("The coffee left a {stain}.","dirty mark that is hard to remove","The coffee left a hole.")]),
("capillary","tiny blood tube","נימית","a very small tube in the body that carries blood",["bone","muscle"],[
 ("Blood flows through each {capillary}.","tiny blood tube","Blood flows through each bone."),
 ("A {capillary} is thinner than a hair.","tiny blood tube","A muscle is thinner than a hair."),
 ("The {capillary} burst under his skin.","tiny blood tube","The bone burst under his skin.")]),
]
build(W,'scripts/packBatch70.json')
