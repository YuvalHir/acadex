import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("airline","company that flies passengers in planes","חברת תעופה","a company that carries passengers in planes",["bank","hotel"],[
 ("The {airline} lost my bag.","company that flies passengers in planes","The bank lost my bag."),
 ("Which {airline} are you flying with?","company that flies passengers in planes","Which hotel are you flying with?"),
 ("The {airline} canceled the flight.","company that flies passengers in planes","The bank canceled the flight.")]),
("cigarette","thin roll of tobacco for smoking","סיגריה","a thin roll of tobacco that people smoke",["candle","pencil"],[
 ("He lit a {cigarette}.","thin roll of tobacco for smoking","He lit a candle."),
 ("She put out the {cigarette}.","thin roll of tobacco for smoking","She put out the pencil."),
 ("There was a {cigarette} on the ground.","thin roll of tobacco for smoking","There was a pencil on the ground.")]),
("portrait","picture of a person's face","דיוקן","a painting or photograph of a person",["landscape","map"],[
 ("The artist painted a {portrait}.","picture of a person's face","The artist painted a map."),
 ("The {portrait} hangs in the hall.","picture of a person's face","The landscape hangs in the hall."),
 ("She smiled in the {portrait}.","picture of a person's face","She smiled in the map.")]),
("noun","word that names a thing","שם עצם","a word that names a person, a place or a thing",["verb","adjective"],[
 ("Table is a {noun}.","word that names a thing","Table is a verb."),
 ("Underline the {noun} in the sentence.","word that names a thing","Underline the verb in the sentence."),
 ("Every sentence has a {noun}.","word that names a thing","Every sentence has an adjective.")]),
("verb","word that shows an action","פועל","a word that shows an action or a state, such as run or be",["noun","adjective"],[
 ("Run is a {verb}.","word that shows an action","Run is a noun."),
 ("Underline the {verb} in the sentence.","word that shows an action","Underline the noun in the sentence."),
 ("Every sentence needs a {verb}.","word that shows an action","Every sentence needs a noun.")]),
("liquid","substance that flows like water","נוזל","a substance that flows and is not solid, like water",["stone","powder"],[
 ("Water is a {liquid}.","substance that flows like water","Water is a stone."),
 ("Pour the {liquid} into the glass.","substance that flows like water","Pour the powder into the glass."),
 ("The {liquid} is hot.","substance that flows like water","The stone is hot.")]),
("nerve","thin fiber that sends signals to the brain","עצב","a thin fiber in the body that sends signals between the brain and the body",["bone","skin"],[
 ("The dentist touched a {nerve}.","thin fiber that sends signals to the brain","The dentist touched a bone."),
 ("The {nerve} in his leg was damaged.","thin fiber that sends signals to the brain","The skin in his leg was damaged."),
 ("Pressure on the {nerve} caused pain.","thin fiber that sends signals to the brain","Pressure on the bone caused pain.")]),
("universe","everything that exists, with all the stars","יקום","everything that exists, including all the stars and planets",["village","island"],[
 ("Scientists study the {universe}.","everything that exists, with all the stars","Scientists study the village."),
 ("The {universe} is very old.","everything that exists, with all the stars","The island is very old."),
 ("There are billions of stars in the {universe}.","everything that exists, with all the stars","There are billions of stars in the island.")]),
("paragraph","group of sentences about one idea","פסקה","a group of sentences about one idea that starts on a new line",["title","letter"],[
 ("Read the first {paragraph}.","group of sentences about one idea","Read the first title."),
 ("Each {paragraph} starts on a new line.","group of sentences about one idea","Each title starts on a new line."),
 ("He wrote a short {paragraph}.","group of sentences about one idea","He wrote a short letter.")]),
("shelter","place that protects people from rain or danger","מקלט","a place that protects people from bad weather or danger",["palace","field"],[
 ("We found a {shelter} under the tree.","place that protects people from rain or danger","We found a palace under the tree."),
 ("They ran to the {shelter} when the siren sounded.","place that protects people from rain or danger","They ran to the field when the siren sounded."),
 ("The {shelter} kept us dry.","place that protects people from rain or danger","The palace kept us dry.")]),
]
build(W,'scripts/packBatch58.json')
