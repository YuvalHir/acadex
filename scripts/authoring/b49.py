import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("empire","group of many countries ruled by one ruler","אימפריה","a group of many countries ruled by one ruler",["village","school"],[
 ("The {empire} was very large.","group of many countries ruled by one ruler","The village was very large."),
 ("The {empire} fell after many wars.","group of many countries ruled by one ruler","The school fell after many wars."),
 ("The emperor ruled a vast {empire}.","group of many countries","The emperor ruled a vast village.")]),
("servant","person who works in another person's home","משרת","a person who works in someone else's home, cooking and cleaning",["master","guest"],[
 ("The {servant} brought tea to the king.","person who works in a home","The master brought tea to the king."),
 ("The {servant} cleaned the house.","person who works in a home","The guest cleaned the house."),
 ("She worked as a {servant} for ten years.","person who works in a home","She worked as a guest for ten years.")]),
("immigrant","person who moves to live in a new country","מהגר","a person who comes to live in a new country",["tourist","citizen"],[
 ("The {immigrant} learned a new language.","person who moves to a new country","The tourist learned a new language."),
 ("He was the only {immigrant} in the class.","person who moves to a new country","He was the only tourist in the class."),
 ("Every {immigrant} has a story.","person who moves to a new country","Every tourist has a story.")]),
("creature","living animal or strange being","יצור","any living animal, or a strange being in a story",["rock","machine"],[
 ("A strange {creature} lived in the cave.","living being","A strange rock lived in the cave."),
 ("The sea hides a strange {creature}.","living being","The sea hides a strange rock."),
 ("The little {creature} ran away.","living animal","The little rock ran away.")]),
("opera","play in which the actors sing everything","אופרה","a play in which the actors sing all the words",["novel","comedy"],[
 ("We saw the {opera} in Vienna.","play in which the actors sing","We saw the novel in Vienna."),
 ("The {opera} lasted three hours.","play in which the actors sing","The novel lasted three hours."),
 ("She sings in the {opera}.","play in which the actors sing","She sings in the novel.")]),
("boundary","line that shows where an area ends","גבול","a line that shows where an area ends",["center","gate"],[
 ("The river is the {boundary} between the two farms.","line where an area ends","The river is the center between the two farms."),
 ("A wall marks the {boundary} around the garden.","line where an area ends","A wall marks the center around the garden."),
 ("Do not cross the {boundary}.","line where an area ends","Do not cross the gate.")]),
("territory","area of land that belongs to a country","שטח","an area of land that belongs to a country or ruler",["ocean","sky"],[
 ("The army entered enemy {territory}.","land that belongs to a country","The army entered enemy ocean."),
 ("The island is French {territory}.","land that belongs to a country","The island is French sky."),
 ("Lions protect their {territory}.","area of land that belongs to them","Lions protect their sky.")]),
("province","large part of a country with its own local government","מחוז","a large part of a country with its own local government",["capital","village"],[
 ("She was born in this {province}.","large part of a country","She was born in this village."),
 ("Each {province} has its own laws.","large part of a country","Each village has its own laws."),
 ("The {province} was hit by floods.","large part of a country","The village was hit by floods.")]),
("currency","money used in a country","מטבע","the money used in a particular country",["language","flag"],[
 ("The euro is the official {currency} in Italy.","money","The euro is the official language in Italy."),
 ("Which {currency} do they use in Japan?","money","Which flag do they use in Japan?"),
 ("The {currency} lost value last year.","money used in a country","The flag lost value last year.")]),
]
build(W,'scripts/packBatch49.json')
