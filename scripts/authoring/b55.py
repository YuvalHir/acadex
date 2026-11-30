import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("organ","body part with a special job","איבר","a part of the body, such as the heart or liver, that has a special job",["hair","nail"],[
 ("The heart is the most important {organ}.","body part with a special job","The heart is the most important hair."),
 ("He needed a new {organ} after the accident.","body part with a special job","He needed a new nail after the accident."),
 ("The surgeon removed the damaged {organ}.","body part with a special job","The surgeon removed the damaged hair.")]),
("pest","small animal that harms plants","מזיק","a small animal or insect that harms crops or plants",["pet","guest"],[
 ("The farmer fought the {pest}.","small animal that harms plants","The farmer fought the pet."),
 ("A {pest} ate the crops.","small animal that harms plants","A guest ate the crops."),
 ("The {pest} damaged the garden.","small animal that harms plants","The guest damaged the garden.")]),
("ray","thin line of light","קרן","a thin line of light or heat",["shadow","cloud"],[
 ("The {ray} came through the window.","thin line of light","The shadow came through the window."),
 ("She saw a {ray} shining through the trees.","thin line of light","She saw a cloud shining through the trees."),
 ("The {ray} warmed his face.","thin line of light","The shadow warmed his face.")]),
("valve","part that controls the flow of water","שסתום","a part that opens and closes to control the flow of a liquid or gas",["lid","wheel"],[
 ("He turned the {valve} to stop the water.","part that controls the flow of water","He turned the lid to stop the water."),
 ("The {valve} was leaking.","part that controls the flow of water","The wheel was leaking."),
 ("The plumber fixed the {valve}.","part that controls the flow of water","The plumber fixed the lid.")]),
("puzzle","game of fitting pieces together","פאזל","a game or toy in which you fit pieces together, or a problem that is hard to solve",["song","race"],[
 ("The child finished the {puzzle}.","game of fitting pieces together","The child finished the song."),
 ("The {puzzle} has a thousand pieces.","game of fitting pieces together","The song has a thousand pieces."),
 ("We did a {puzzle} on the rainy day.","game of fitting pieces together","We did a race on the rainy day.")]),
("lump","small hard piece","גוש","a small solid piece of something with no clear shape",["drop","slice"],[
 ("She put a {lump} of sugar in her tea.","small hard piece","She put a drop of sugar in her tea."),
 ("He felt a {lump} under his skin.","small hard piece","He felt a slice under his skin."),
 ("There was a {lump} of coal in the box.","small hard piece","There was a drop of coal in the box.")]),
("rack","frame for holding things","מתלה","a frame with bars or shelves for holding things",["tent","bucket"],[
 ("He put the coat on the {rack}.","frame for holding things","He put the coat on the tent."),
 ("The bike is on the {rack}.","frame for holding things","The bike is on the bucket."),
 ("The {rack} is full of bottles.","frame for holding things","The tent is full of bottles.")]),
("reservoir","large lake for storing water","מאגר מים","a large lake, often made by people, where water is stored",["desert","volcano"],[
 ("The city gets its water from the {reservoir}.","large lake for storing water","The city gets its water from the desert."),
 ("The {reservoir} is almost empty.","large lake for storing water","The volcano is almost empty."),
 ("Boats are not allowed on the {reservoir}.","large lake for storing water","Boats are not allowed on the desert.")]),
("grid","pattern of crossing lines","רשת","a pattern of straight lines that cross each other to make squares",["spiral","dot"],[
 ("The map is drawn on a {grid}.","pattern of crossing lines","The map is drawn on a spiral."),
 ("Find the street on the {grid}.","pattern of crossing lines","Find the street on the dot."),
 ("The city streets form a {grid}.","pattern of crossing lines","The city streets form a spiral.")]),
("strand","single thin thread","גדיל","a single thin thread or hair",["rope","wig"],[
 ("A {strand} of hair fell on her face.","single thin thread","A rope of hair fell on her face."),
 ("She pulled a {strand} from the sweater.","single thin thread","She pulled a wig from the sweater."),
 ("The spider made a {strand} of silk.","single thin thread","The spider made a rope of silk.")]),
("flesh","soft part of the body under the skin","בשר","the soft part of the body of a person or animal, under the skin",["bone","hair"],[
 ("The knife cut into the {flesh}.","soft part of the body under the skin","The knife cut into the bone."),
 ("The lion tore the {flesh}.","soft part of the body under the skin","The lion tore the hair."),
 ("The doctor touched the {flesh} near the wound.","soft part of the body under the skin","The doctor touched the bone near the wound.")]),
]
build(W,'scripts/packBatch55.json')
