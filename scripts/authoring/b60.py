import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("bat","small animal that flies at night","עטלף","a small animal like a mouse with wings that flies at night",["mouse","frog"],[
 ("A {bat} flew out of the cave.","small animal that flies at night","A mouse flew out of the cave."),
 ("The {bat} sleeps upside down.","small animal that flies at night","The frog sleeps upside down."),
 ("We saw a {bat} at dusk.","small animal that flies at night","We saw a mouse at dusk.")]),
("beam","long thick piece of wood in a building","קורה","a long thick piece of wood or metal that holds up part of a building",["window","carpet"],[
 ("The roof is held up by a {beam}.","long thick piece of wood in a building","The roof is held up by a window."),
 ("The {beam} cracked.","long thick piece of wood in a building","The carpet cracked."),
 ("The workers lifted the {beam}.","long thick piece of wood in a building","The workers lifted the carpet.")]),
("basin","wide bowl for washing","אגן","a wide round bowl that you fill with water for washing",["ladder","pillow"],[
 ("She filled the {basin} with water.","wide bowl for washing","She filled the ladder with water."),
 ("He washed his hands in the {basin}.","wide bowl for washing","He washed his hands in the pillow."),
 ("The {basin} was empty.","wide bowl for washing","The ladder was empty.")]),
("atom","tiny particle that matter is made of","אטום","a tiny particle that everything is made of",["star","rock"],[
 ("Scientists studied the {atom}.","tiny particle that matter is made of","Scientists studied the star."),
 ("Every {atom} is very small.","tiny particle that matter is made of","Every rock is very small."),
 ("The {atom} has a center called a nucleus.","tiny particle that matter is made of","The star has a center called a nucleus.")]),
("calculator","small machine that does math","מחשבון","a small machine that you use to do math",["clock","radio"],[
 ("Use a {calculator} for the sum.","small machine that does math","Use a clock for the sum."),
 ("He pressed the button on the {calculator}.","small machine that does math","He pressed the button on the radio."),
 ("My {calculator} needs a new battery.","small machine that does math","My radio needs a new battery.")]),
("clip","small metal piece that holds papers together","מהדק","a small piece of metal or plastic that holds things together",["coin","key"],[
 ("She put a {clip} on the papers.","small metal piece that holds papers together","She put a coin on the papers."),
 ("The {clip} fell off the page.","small metal piece that holds papers together","The key fell off the page."),
 ("I need a {clip} for these papers.","small metal piece that holds papers together","I need a coin for these papers.")]),
("colony","group of animals that live together","מושבה","a large group of animals or insects that live together",["pond","tower"],[
 ("The ants built a {colony} under the tree.","group of animals that live together","The ants built a pond under the tree."),
 ("The {colony} has thousands of bees.","group of animals that live together","The tower has thousands of bees."),
 ("The queen protects the {colony}.","group of animals that live together","The queen protects the pond.")]),
("aluminum","light silver metal","אלומיניום","a light silver metal used for cans and planes",["wood","glass"],[
 ("The can is made of {aluminum}.","light silver metal","The can is made of wood."),
 ("He wrapped the food in {aluminum} foil.","light silver metal","He wrapped the food in glass foil."),
 ("Planes use {aluminum} to stay light.","light silver metal","Planes use wood to stay light.")]),
("axis","imaginary line a thing turns around","ציר","an imaginary line that something turns around",["corner","surface"],[
 ("The Earth spins on an {axis}.","imaginary line a thing turns around","The Earth spins on a corner."),
 ("The wheel turns around the {axis}.","imaginary line a thing turns around","The wheel turns around the surface."),
 ("Draw a line along the {axis}.","imaginary line a thing turns around","Draw a line along the corner.")]),
]
build(W,'scripts/packBatch60.json')
