import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('conceive','form an idea in the mind','לדמיין','to form an idea or plan in your mind',['forget','destroy'],[
 ('She could not {conceive} such a cruel act.','imagine','She could not forget such a cruel act.'),
 ('The architect will {conceive} a new design.','invent','The architect will destroy a new design.'),
 ('It is hard to {conceive} how big space is.','picture','It is hard to forget how big space is.')]),
('dictate','say words for someone to write','להכתיב','to speak words aloud so that another person can write them down',['ignore','erase'],[
 ('The boss will {dictate} the letter to his assistant.','speak','The boss will ignore the letter to his assistant.'),
 ('He likes to {dictate} notes while walking.','speak','He likes to erase notes while walking.'),
 ('Please {dictate} the address slowly.','read out','Please ignore the address slowly.')]),
('flip','turn over quickly','להפוך','to turn something over quickly so the other side shows',['freeze','hold'],[
 ('Please {flip} the pancake now.','turn over','Please freeze the pancake now.'),
 ('He will {flip} the card.','turn over','He will hold the card.'),
 ('Do not {flip} the boat in the rapids.','tip over','Do not freeze the boat in the rapids.')]),
('gut','belly area','בטן','the stomach and the area of the body around it',['ear','knee'],[
 ('He felt a sharp pain in his {gut}.','belly','He felt a sharp pain in his ear.'),
 ('The punch hit him in the {gut}.','belly','The punch hit him in the knee.'),
 ('Too much spicy food hurt my {gut}.','stomach','Too much spicy food hurt my ear.')]),
('terminal','end station','מסוף','a building where trips by train, bus, or plane begin or end',['entrance','ticket'],[
 ('The train reached the {terminal} at noon.','station','The train reached the entrance at noon.'),
 ('We waited for our flight at the airport {terminal}.','building','We waited for our flight at the airport ticket.'),
 ('The {terminal} was crowded with travelers.','station','The ticket was crowded with travelers.')]),
('rewrite','write again','לכתוב מחדש','to write something again to make it better',['burn','ignore'],[
 ('She had to {rewrite} the essay.','write again','She had to burn the essay.'),
 ('The author will {rewrite} the last chapter.','redo','The author will ignore the last chapter.'),
 ('Please {rewrite} your answer more clearly.','redo','Please burn your answer more clearly.')]),
('replacement','thing that takes a place','תחליף','a person or thing that takes the place of another',['owner','tool'],[
 ('The {replacement} for the broken window arrived today.','substitute','The owner for the broken window arrived today.'),
 ('She is the {replacement} for the sick teacher.','substitute','She is the tool for the sick teacher.'),
 ('The {replacement} of old pipes took a week.','swapping','The owner of old pipes took a week.')]),
('reconstruct','build again','לשחזר','to build or create something again after it was lost or broken',['destroy','ignore'],[
 ('Workers will {reconstruct} the bridge after the flood.','rebuild','Workers will destroy the bridge after the flood.'),
 ('Police tried to {reconstruct} the accident.','piece together','Police tried to ignore the accident.'),
 ('Scientists {reconstruct} the face from the skull.','rebuild','Scientists destroy the face from the skull.')]),
('ton','thousand kilos','טון','a unit of weight equal to one thousand kilograms',['gram','meter'],[
 ('The truck carries one {ton} of sand.','thousand kilos','The truck carries one gram of sand.'),
 ('The box weighs more than a {ton}.','thousand kilos','The box weighs more than a meter.'),
 ('One {ton} is a lot of weight.','thousand kilos','One gram is a lot of weight.')]),
]
build(W,'scripts/packBatch116.json')
