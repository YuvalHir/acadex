import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("airplane","flying machine with wings","מטוס","a flying machine with wings and engines",["train","boat"],[
 ("The {airplane} landed at noon.","flying machine with wings","The train landed at noon."),
 ("We watched the {airplane} take off.","flying machine with wings","We watched the train take off."),
 ("The {airplane} flew over the mountains.","flying machine with wings","The boat flew over the mountains.")]),
("apple","round red or green fruit","תפוח","a round fruit that is red, green or yellow",["potato","lemon"],[
 ("She ate the {apple} for lunch.","round red or green fruit","She ate the potato for lunch."),
 ("The {apple} fell from the tree.","round red or green fruit","The potato fell from the tree."),
 ("He cut the {apple} in half.","round red or green fruit","He cut the potato in half.")]),
("bubble","thin ball of soap or air","בועה","a thin ball of liquid filled with air",["stone","cube"],[
 ("The child blew a big {bubble}.","thin ball of air","The child blew a big stone."),
 ("The {bubble} floated up and popped.","thin ball of air","The stone floated up and popped."),
 ("A {bubble} rose to the top of the water.","thin ball of air","A stone rose to the top of the water.")]),
("cattle","cows kept on a farm","בקר","cows and bulls kept on a farm",["birds","fish"],[
 ("The {cattle} are grazing in the field.","cows kept on a farm","The birds are grazing in the field."),
 ("The farmer owns two hundred {cattle}.","cows","The farmer owns two hundred birds."),
 ("{Cattle} give us milk and meat.","Cows","Birds give us milk and meat.")]),
("classroom","room where students have lessons","כיתה","a room in a school where students have lessons",["kitchen","stadium"],[
 ("The students were quiet in the {classroom}.","room where students have lessons","The students were quiet in the kitchen."),
 ("The teacher entered the {classroom}.","room where students have lessons","The teacher entered the stadium."),
 ("Our {classroom} has big windows.","room where students have lessons","Our kitchen has big windows.")]),
("clue","small sign that helps you solve a problem","רמז","a small sign or fact that helps you solve a problem",["answer","lie"],[
 ("The police found a {clue} at the scene.","small sign that helps solve a problem","The police found an answer at the scene."),
 ("I have no {clue} where he is.","small sign that helps me find out","I have no answer where he is."),
 ("This letter may be a {clue}.","small sign that helps solve a problem","This letter may be a lie.")]),
("comma","small mark like a tail that separates parts of a sentence","פסיק","a small mark (,) that separates parts of a sentence",["period","question mark"],[
 ("You forgot a {comma} here.","small mark (,) in writing","You forgot a period here."),
 ("Put a {comma} after the first word.","small mark (,) in writing","Put a period after the first word."),
 ("The {comma} is in the wrong place.","small mark (,) in writing","The period is in the wrong place.")]),
("continent","very large area of land such as Africa","יבשת","one of the seven very large areas of land on Earth",["island","city"],[
 ("Africa is a {continent}.","very large area of land","Africa is an island."),
 ("Which {continent} do you live on?","very large area of land","Which island do you live on?"),
 ("Antarctica is the coldest {continent}.","area of land","Antarctica is the coldest city.")]),
("cord","thick string or electric wire","חוט","a thick string, or a wire that carries electricity",["chain","button"],[
 ("He tripped on the {cord}.","thick string or electric wire","He tripped on the chain."),
 ("Pull the {cord} to turn on the light.","thick string","Pull the chain to turn on the light."),
 ("The phone {cord} is too short.","wire","The phone chain is too short.")]),
("crystal","clear hard stone with flat sides","גביש","a clear, hard stone with flat sides",["mud","feather"],[
 ("The {crystal} sparkled in the sun.","clear hard stone with flat sides","The mud sparkled in the sun."),
 ("She found a {crystal} in the cave.","clear hard stone with flat sides","She found a feather in the cave."),
 ("Salt forms a {crystal} when it dries.","clear hard stone with flat sides","Salt forms a feather when it dries.")]),
("diary","daily notebook","יומן","a book in which you write what happens to you each day",["map","menu"],[
 ("She writes in her {diary} every night.","daily notebook","She writes in her map every night."),
 ("He kept a secret {diary}.","daily notebook","He kept a secret map."),
 ("I found my old {diary} in the attic.","daily notebook","I found my old menu in the attic.")]),
("dictionary","book that explains the meanings of words","מילון","a book that lists words and explains what they mean",["atlas","novel"],[
 ("Look it up in the {dictionary}.","book that explains the meanings of words","Look it up in the atlas."),
 ("I bought a new English {dictionary}.","book that explains the meanings of words","I bought a new English atlas."),
 ("The {dictionary} is on the shelf.","book that explains the meanings of words","The atlas is on the shelf.")]),
("diagram","simple drawing that explains how something works","תרשים","a simple drawing that explains how something works",["photo","story"],[
 ("The teacher drew a {diagram} on the board.","simple drawing that explains how something works","The teacher drew a photo on the board."),
 ("Follow the {diagram} to build the shelf.","simple drawing that explains how something works","Follow the photo to build the shelf."),
 ("The {diagram} shows the parts of an engine.","simple drawing that explains how something works","The story shows the parts of an engine.")]),
("emperor","male ruler of an empire","קיסר","a man who rules an empire",["servant","soldier"],[
 ("The {emperor} lived in a golden palace.","male ruler of an empire","The servant lived in a golden palace."),
 ("The people bowed to the {emperor}.","male ruler of an empire","The people bowed to the soldier."),
 ("The {emperor} rode a white horse.","male ruler of an empire","The soldier rode a white horse.")]),
("applause","sound of clapping hands","מחיאות כפיים","the sound of people clapping to show they enjoyed something",["silence","shouting"],[
 ("The singer received loud {applause}.","clapping","The singer received loud silence."),
 ("The room burst into {applause}.","clapping","The room burst into silence."),
 ("The {applause} lasted for a minute.","sound of clapping hands","The silence lasted for a minute.")]),
]
build(W,'scripts/packBatch50.json')
