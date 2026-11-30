import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("leaf","flat green part of a plant","עלה","the flat green part of a plant that grows from a stem",["root","branch"],[
 ("A {leaf} fell on my head.","flat green part of a plant","A root fell on my head."),
 ("The {leaf} turned yellow in autumn.","flat green part of a plant","The branch turned yellow in autumn."),
 ("She picked up the {leaf} from the ground.","flat green part of a plant","She picked up the root from the ground.")]),
("lung","body part used for breathing","ריאה","the body part inside the chest that you use to breathe",["kidney","stomach"],[
 ("The doctor listened to his {lung}.","body part used for breathing","The doctor listened to his kidney."),
 ("Smoke can hurt the {lung}.","body part used for breathing","Smoke can hurt the stomach."),
 ("A healthy {lung} fills with air.","body part used for breathing","A healthy kidney fills with air.")]),
("liver","body part that cleans the blood","כבד","the big body part that cleans the blood and helps with digestion",["heart","bone"],[
 ("The doctor checked his {liver}.","body part that cleans the blood","The doctor checked his heart."),
 ("Her {liver} is healthy.","body part that cleans the blood","Her bone is healthy."),
 ("Too much alcohol can hurt the {liver}.","body part that cleans the blood","Too much alcohol can hurt the heart.")]),
("nest","home that a bird builds","קן","a home that a bird builds for its eggs",["cage","tent"],[
 ("The bird sat in the {nest}.","home that a bird builds","The bird sat in the cage."),
 ("We saw a {nest} in the tree.","home that a bird builds","We saw a tent in the tree."),
 ("The wind knocked the {nest} down.","home that a bird builds","The wind knocked the tent down.")]),
("monkey","furry animal that climbs trees","קוף","a furry animal with a long tail that climbs trees",["rabbit","turtle"],[
 ("The {monkey} climbed the tree.","furry animal that climbs trees","The turtle climbed the tree."),
 ("A {monkey} ate the banana.","furry animal that climbs trees","A rabbit ate the banana."),
 ("We fed the {monkey} at the zoo.","furry animal that climbs trees","We fed the rabbit at the zoo.")]),
("mall","big building with many shops","קניון","a big building with many shops inside",["museum","hospital"],[
 ("We went to the {mall} to buy shoes.","big building with many shops","We went to the museum to buy shoes."),
 ("The {mall} is crowded on Saturday.","big building with many shops","The hospital is crowded on Saturday."),
 ("She works at the {mall}.","big building with many shops","She works at the museum.")]),
("marble","small glass ball for games","גולה","a small glass ball that children play with",["coin","button"],[
 ("He lost his {marble}.","small glass ball for games","He lost his coin."),
 ("The {marble} rolled under the bed.","small glass ball for games","The button rolled under the bed."),
 ("She found a {marble} in the garden.","small glass ball for games","She found a coin in the garden.")]),
("mineral","natural substance found in the ground","מינרל","a natural substance found in the ground, such as salt",["fruit","insect"],[
 ("Salt is a {mineral}.","natural substance found in the ground","Salt is a fruit."),
 ("The rock contains a rare {mineral}.","natural substance found in the ground","The rock contains a rare insect."),
 ("The miner found a valuable {mineral}.","natural substance found in the ground","The miner found a valuable fruit.")]),
("poster","large printed picture","פוסטר","a large printed picture that you put on a wall",["window","shelf"],[
 ("She hung a {poster} above her bed.","large printed picture","She hung a window above her bed."),
 ("The {poster} advertised the concert.","large printed picture","The shelf advertised the concert."),
 ("I saw the {poster} on the wall.","large printed picture","I saw the window on the wall.")]),
("powder","very fine dry dust","אבקה","a dry substance made of very small pieces",["liquid","stone"],[
 ("She mixed the {powder} with milk.","very fine dry dust","She mixed the stone with milk."),
 ("The {powder} spilled on the floor.","very fine dry dust","The liquid spilled on the floor."),
 ("Add the {powder} to the water.","very fine dry dust","Add the liquid to the water.")]),
("ruler","flat stick with numbers","סרגל","a flat stick with numbers that you use to measure and draw straight lines",["needle","rope"],[
 ("He measured the paper with a {ruler}.","flat stick with numbers","He measured the paper with a needle."),
 ("I left my {ruler} at school.","flat stick with numbers","I left my rope at school."),
 ("The teacher gave me a {ruler}.","flat stick with numbers","The teacher gave me a needle.")]),
("quiz","short test","חידון","a short test with a few questions",["lesson","holiday"],[
 ("We have a {quiz} on Friday.","short test","We have a lesson on Friday."),
 ("The teacher gave a {quiz} today.","short test","The teacher gave a holiday today."),
 ("She passed the {quiz}.","short test","She passed the holiday.")]),
("rhythm","pattern of beats","קצב","a regular pattern of beats in music",["color","word"],[
 ("I like the {rhythm} of this song.","pattern of beats","I like the color of this song."),
 ("The drummer kept a steady {rhythm}.","pattern of beats","The drummer kept a steady word."),
 ("Clap to the {rhythm}.","pattern of beats","Clap to the color.")]),
("scroll","long roll of paper with writing","מגילה","a long roll of paper with writing on it",["envelope","carpet"],[
 ("The king read the {scroll}.","long roll of paper with writing","The king read the envelope."),
 ("They found an old {scroll} in the cave.","long roll of paper with writing","They found an old carpet in the cave."),
 ("The {scroll} was written in Hebrew.","long roll of paper with writing","The envelope was written in Hebrew.")]),
]
build(W,'scripts/packBatch53.json')
