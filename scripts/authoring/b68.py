import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("charity","group that helps people in need","ארגון צדקה","a group that collects money and gives help to people in need",["bank","theater"],[
 ("She gave money to the {charity}.","group that helps people in need","She gave money to the bank."),
 ("The {charity} feeds poor families.","group that helps people in need","The theater feeds poor families."),
 ("He works for a {charity}.","group that helps people in need","He works for a theater.")]),
("publisher","company that prints and sells books","הוצאה לאור","a company that prints and sells books",["school","museum"],[
 ("The {publisher} accepted her novel.","company that prints and sells books","The school accepted her novel."),
 ("The {publisher} sent us ten copies.","company that prints and sells books","The museum sent us ten copies."),
 ("He wrote to the {publisher}.","company that prints and sells books","He wrote to the museum.")]),
("entrance","door or gate where you go in","כניסה","the door or gate where you go into a place",["exit","roof"],[
 ("Meet me at the {entrance}.","door or gate where you go in","Meet me at the roof."),
 ("The {entrance} was locked.","door or gate where you go in","The roof was locked."),
 ("A guard stood by the {entrance}.","door or gate where you go in","A guard stood by the roof.")]),
("log","thick piece of a tree trunk","בול עץ","a thick piece of a tree trunk or a big branch",["stone","rope"],[
 ("He sat on a {log} by the fire.","thick piece of a tree trunk","He sat on a stone by the fire."),
 ("The {log} floated down the river.","thick piece of a tree trunk","The rope floated down the river."),
 ("They cut the {log} into pieces.","thick piece of a tree trunk","They cut the rope into pieces.")]),
("calcium","mineral that makes bones strong","סידן","a mineral in milk that makes bones and teeth strong",["sugar","salt"],[
 ("Milk has a lot of {calcium}.","mineral that makes bones strong","Milk has a lot of sugar."),
 ("Bones need {calcium}.","mineral that makes bones strong","Bones need salt."),
 ("The doctor said she needs more {calcium}.","mineral that makes bones strong","The doctor said she needs more sugar.")]),
("chromosome","thread-like part of a cell with genes","כרומוזום","a thread-like part inside a cell that carries genes",["feather","tooth"],[
 ("The {chromosome} is inside the nucleus.","thread-like part of a cell with genes","The tooth is inside the nucleus."),
 ("The scientist counted each {chromosome}.","thread-like part of a cell with genes","The scientist counted each feather."),
 ("A damaged {chromosome} can cause disease.","thread-like part of a cell with genes","A damaged tooth can cause disease.")]),
("altitude","height above sea level","גובה","the height of a place above the level of the sea",["temperature","speed"],[
 ("The plane flew at a high {altitude}.","height above sea level","The plane flew at a high speed."),
 ("It is hard to breathe at this {altitude}.","height above sea level","It is hard to breathe at this temperature."),
 ("The {altitude} of the town is 800 meters.","height above sea level","The speed of the town is 800 meters.")]),
("neuron","cell that carries signals in the brain","נוירון","a nerve cell that carries signals in the brain and body",["bone","hair"],[
 ("Signals travel along the {neuron}.","cell that carries signals in the brain","Signals travel along the bone."),
 ("The scientist studied a single {neuron}.","cell that carries signals in the brain","The scientist studied a single hair."),
 ("Each {neuron} is connected to others.","cell that carries signals in the brain","Each bone is connected to others.")]),
("mechanic","person who fixes cars and machines","מכונאי","a person whose job is to fix cars and machines",["farmer","dentist"],[
 ("The {mechanic} fixed our car.","person who fixes cars and machines","The dentist fixed our car."),
 ("My uncle is a {mechanic}.","person who fixes cars and machines","My uncle is a farmer."),
 ("The {mechanic} checked the engine.","person who fixes cars and machines","The farmer checked the engine.")]),
("philosopher","person who studies big questions about life","פילוסוף","a person who thinks and writes about big questions, such as what is true",["soldier","baker"],[
 ("Socrates was a famous {philosopher}.","person who studies big questions about life","Socrates was a famous soldier."),
 ("The {philosopher} asked what is truth.","person who studies big questions about life","The baker asked what is truth."),
 ("She wants to be a {philosopher}.","person who studies big questions about life","She wants to be a baker.")]),
]
build(W,'scripts/packBatch68.json')
