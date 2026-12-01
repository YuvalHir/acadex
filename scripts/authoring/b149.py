import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('strip','long thin piece','רצועה','a long narrow piece of something',['circle','block'],[
 ('He cut the paper into one {strip}.','thin piece','He cut the paper into one circle.'),
 ('She wore a red {strip} in her hair.','ribbon','She wore a red circle in her hair.'),
 ('A {strip} of land runs along the sea.','narrow piece','A block of land runs along the sea.')]),
('mount','climb onto','לעלות על','to get up onto something, such as a horse or a bike',['leave','fall'],[
 ('The rider will {mount} the horse.','climb onto','The rider will leave the horse.'),
 ('He tried to {mount} the bike.','climb onto','He tried to fall the bike.'),
 ('She had to {mount} the stage quickly.','climb onto','She had to leave the stage quickly.')]),
('counter','kitchen surface','דלפק','a long flat surface in a kitchen or shop where you work or pay',['floor','ceiling'],[
 ('She put the bag on the {counter}.','table','She put the bag on the floor.'),
 ('The cake is on the kitchen {counter}.','worktop','The cake is on the kitchen ceiling.'),
 ('Pay at the {counter} near the door.','till','Pay at the floor near the door.')]),
('bid','offer a price','הצעה','an offer of how much you will pay for something',['refusal','gift'],[
 ('She made a {bid} for the painting.','price offer','She made a gift for the painting.'),
 ('His {bid} was too low.','price offer','His gift was too low.'),
 ('The highest {bid} won the house.','price offer','The highest refusal won the house.')]),
('pose','position for a picture','תנוחה','a position that you hold your body in for a picture',['mistake','habit'],[
 ('She held the {pose} for a minute.','stance','She held the mistake for a minute.'),
 ('The model took a new {pose}.','stance','The model took a new habit.'),
 ('That yoga {pose} is hard.','stance','That yoga habit is hard.')]),
('substitute','replacement','מחליף','a person or thing that takes the place of another',['owner','leader'],[
 ('The team sent in one {substitute}.','replacement','The team sent in one leader.'),
 ('Honey is a good {substitute} for sugar.','replacement','Honey is a good owner for sugar.'),
 ('Our {substitute} teacher was kind.','stand-in','Our owner teacher was kind.')]),
('mole','small digging animal','חפרפרת','a small animal that digs tunnels under the ground',['bird','fish'],[
 ('The {mole} dug a hole in the garden.','digger','The bird dug a hole in the garden.'),
 ('A {mole} lives under the lawn.','digger','A fish lives under the lawn.'),
 ('The farmer saw one {mole} near the field.','digger','The farmer saw one fish near the field.')]),
('whilst','during the time that','בעוד','at the same time as something else is happening',['after','unless'],[
 ('She read {whilst} he cooked.','while','She read after he cooked.'),
 ('Do not talk {whilst} I am working.','while','Do not talk unless I am working.'),
 ('He sang {whilst} he walked home.','while','He sang after he walked home.')]),
]
build(W,'scripts/packBatch149.json')
