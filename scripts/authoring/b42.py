import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("rail","metal bar that a train runs on","מסילה","a long metal bar that a train runs on",["road","bridge"],[
 ("The train left the {rail}.","metal track","The train left the road."),
 ("A worker fixed the {rail}.","metal track","A worker fixed the road."),
 ("The old {rail} goes through the forest.","metal track","The old road goes through the forest.")]),
("vessel","large boat or ship","ספינה","a large boat or ship",["car","plane"],[
 ("The {vessel} left the port at dawn.","large boat","The plane left the port at dawn."),
 ("A huge {vessel} sailed past us.","ship","A huge plane sailed past us."),
 ("The {vessel} carried oil across the sea.","large boat","The plane carried oil across the sea.")]),
("sheep","farm animal with thick wool","כבשה","a farm animal with thick wool",["cow","goat"],[
 ("A {sheep} was eating grass.","farm animal with thick wool","A goat was eating grass."),
 ("The {sheep} has soft white wool.","farm animal with thick wool","The goat has soft white wool."),
 ("We saw a {sheep} in the field.","farm animal with thick wool","We saw a goat in the field.")]),
("slice","thin piece cut from something","פרוסה","a thin piece cut from something",["crumb","whole"],[
 ("She ate a {slice} of bread.","thin piece","She ate a crumb of bread."),
 ("Can I have a {slice} of cake?","thin piece","Can I have a crumb of cake?"),
 ("He cut a {slice} of cheese.","thin piece","He cut a crumb of cheese.")]),
("grain","single tiny seed of wheat or rice","גרגר","a tiny hard seed of wheat, rice or corn",["leaf","root"],[
 ("There was not a {grain} of rice left.","tiny seed","There was not a leaf of rice left."),
 ("The farmer stores every {grain} of wheat.","tiny seed","The farmer stores every leaf of wheat."),
 ("A single {grain} fell on the floor.","tiny seed","A single leaf fell on the floor.")]),
("shore","land at the edge of the sea","חוף","the land at the edge of the sea or a lake",["mountain","island"],[
 ("The boat reached the {shore}.","land at the edge of the sea","The boat reached the mountain."),
 ("We walked along the {shore}.","land at the edge of the sea","We walked along the mountain."),
 ("Waves washed up on the {shore}.","land at the edge of the sea","Waves washed up on the mountain.")]),
("autumn","season between summer and winter","סתיו","the season of the year between summer and winter",["spring","winter"],[
 ("The leaves fall in {autumn}.","the season between summer and winter","The leaves fall in spring."),
 ("We go back to school in {autumn}.","the season between summer and winter","We go back to school in spring."),
 ("I like {autumn} best.","the season between summer and winter","I like spring best.")]),
("hunger","feeling that you need food","רעב","the feeling that you need to eat",["thirst","sleep"],[
 ("He could not sleep because of {hunger}.","needing food","He could not sleep because of thirst."),
 ("Millions of people suffer from {hunger}.","a lack of food","Millions of people suffer from thirst."),
 ("She felt {hunger} after the long walk.","the need to eat","She felt thirst after the long walk.")]),
("thirst","feeling that you need to drink","צמא","the feeling that you need to drink",["hunger","sleep"],[
 ("The hot sun gave us a great {thirst}.","need to drink","The hot sun gave us a great hunger."),
 ("He drank water to stop his {thirst}.","need to drink","He drank water to stop his hunger."),
 ("She felt {thirst} in the desert.","the need to drink","She felt hunger in the desert.")]),

]
build(W,'scripts/packBatch42.json')
