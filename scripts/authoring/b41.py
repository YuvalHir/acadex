import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("gently","in a soft and careful way","בעדינות","in a soft and careful way",["roughly","loudly"],[
 ("She touched the baby {gently}.","in a soft and careful way","She touched the baby roughly."),
 ("He closed the door {gently}.","in a soft and careful way","He closed the door roughly."),
 ("Pet the dog {gently}.","in a soft and careful way","Pet the dog roughly.")]),
("automatically","by itself, without anyone pushing a button","אוטומטית","by itself, without a person doing it",["slowly","manually"],[
 ("The door opens {automatically}.","by itself","The door opens slowly."),
 ("The lights turn on {automatically}.","by itself","The lights turn on slowly."),
 ("The file saves {automatically}.","by itself","The file saves slowly.")]),
("differently","in another way","אחרת","in a way that is not the same",["identically","slowly"],[
 ("Twins can think {differently}.","in another way","Twins can think identically."),
 ("She did the exercise {differently}.","in another way","She did the exercise identically."),
 ("Everyone dresses {differently}.","in another way","Everyone dresses identically.")]),
("undergo","go through something difficult","לעבור","to go through something, often hard or painful",["avoid","enjoy"],[
 ("He will {undergo} surgery next week.","go through","He will avoid surgery next week."),
 ("The town had to {undergo} big changes.","go through","The town had to avoid big changes."),
 ("Patients {undergo} many tests.","go through","Patients avoid many tests.")]),
("intense","very strong","עז","very strong and deep",["mild","weak"],[
 ("The heat was {intense}.","very strong","The heat was mild."),
 ("The pain became {intense}.","very strong","The pain became mild."),
 ("Her stare was {intense}.","very strong","Her stare was weak.")]),
("distinct","clearly different","מובחן","clearly different from others",["similar","vague"],[
 ("The two songs are very {distinct}.","clearly different","The two songs are very similar."),
 ("Each color is {distinct}.","clearly different","Each color is similar."),
 ("His accent is {distinct}.","clearly different","His accent is similar.")]),
("precise","exactly right","מדויק","exactly right, with no mistakes",["rough","vague"],[
 ("The measurement was {precise}.","exactly right","The measurement was rough."),
 ("Her answer was {precise}.","exactly right","Her answer was vague."),
 ("He is always {precise} with numbers.","exactly right","He is always rough with numbers.")]),

("pot","round container for cooking","סיר","a deep round container used for cooking",["bag","hat"],[
 ("She cooked soup in a big {pot}.","round container for cooking","She cooked soup in a big bag."),
 ("The {pot} is on the stove.","round container for cooking","The hat is on the stove."),
 ("He washed the {pot} after dinner.","round container for cooking","He washed the bag after dinner.")]),
("bin","container for throwing away rubbish","פח","a container for throwing away rubbish",["fridge","basket"],[
 ("Throw the paper in the {bin}.","container for throwing away rubbish","Throw the paper in the fridge."),
 ("The {bin} is full.","container for throwing away rubbish","The fridge is full."),
 ("There is a {bin} next to the bench.","container for throwing away rubbish","There is a fridge next to the bench.")]),
("pile","heap","ערימה","a heap of things lying on top of each other",["pair","single"],[
 ("There is a {pile} of books on the desk.","heap","There is a pair of books on the desk."),
 ("She left a {pile} of clothes on the bed.","heap","She left a pair of clothes on the bed."),
 ("A {pile} of leaves covered the path.","heap","A pair of leaves covered the path.")]),
("brush","tool with thin hairs for painting or cleaning","מברשת","a tool with thin hairs used for painting or cleaning",["ladder","spoon"],[
 ("I need a {brush} to paint the wall.","tool with thin hairs for painting or cleaning","I need a ladder to paint the wall."),
 ("He cleaned his shoes with a {brush}.","tool with thin hairs for painting or cleaning","He cleaned his shoes with a spoon."),
 ("The artist put down her {brush}.","tool with thin hairs for painting or cleaning","The artist put down her ticket.")]),
]
build(W,'scripts/packBatch41.json')
