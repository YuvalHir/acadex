import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('profile','short description of a person','פרופיל','a short description that gives the main facts about a person',['review','advertisement'],[
 ('The magazine published a {profile} of the actor.','short description of a person','The magazine published a review of the actor.'),
 ('Her online {profile} lists her skills.','short description of her','Her online advertisement lists her skills.'),
 ('Read his {profile} before the interview.','short description','Read his review before the interview.')]),
('coverage','news reporting','סיקור','reporting about an event in newspapers, on television or online',['advertising','entertainment'],[
 ('The election received live {coverage}.','news reporting','The election received live entertainment.'),
 ('Their {coverage} of the storm lasted all night.','news reporting','Their advertising of the storm lasted all night.'),
 ('We watched the {coverage} on television.','news reporting','We watched the advertising on television.')]),
('tension','feeling of worry or stress','מתח','a feeling of worry or stress that makes it hard to relax',['excitement','relief'],[
 ('You could feel the {tension} in the room.','feeling of worry or stress','You could feel the excitement in the room.'),
 ('The argument created {tension} between them.','a feeling of worry or stress','The argument created relief between them.'),
 ('She tried to ease the {tension}.','feeling of worry or stress','She tried to ease the excitement.')]),
('welfare','health and happiness','רווחה','the health, happiness and good living conditions of people or animals',['appearance','popularity'],[
 ('The charity protects the {welfare} of children.','health and happiness','The charity protects the popularity of children.'),
 ('Animal {welfare} matters to her.','health and happiness','Animal appearance matters to her.'),
 ('Their {welfare} is our main concern.','health and happiness','Their popularity is our main concern.')]),
('expansion','growth in size','התרחבות','an increase in the size or amount of something',['decline','replacement'],[
 ('The company plans further {expansion}.','growth in size','The company plans further decline.'),
 ('Rapid {expansion} brought new problems.','growth in size','Rapid replacement brought new problems.'),
 ('The {expansion} of the city continued.','growth in size','The decline of the city continued.')]),
('restriction','rule that limits what you can do','הגבלה','a rule that limits what someone can do',['reward','suggestion'],[
 ('There is a {restriction} on parking here.','rule that limits what you can do','There is a reward on parking here.'),
 ('The new {restriction} affects all drivers.','rule that limits what you can do','The new suggestion affects all drivers.'),
 ('They removed the {restriction} last week.','rule that limits what you can do','They removed the reward last week.')]),
('foundation','solid base','יסוד','a strong base on which something is built or developed',['roof','decoration'],[
 ('The house needs a strong {foundation}.','solid base','The house needs a strong roof.'),
 ('Trust is the {foundation} of their friendship.','solid base','Trust is the decoration of their friendship.'),
 ('They checked the {foundation} for cracks.','solid base','They checked the roof for cracks.')]),
('innovation','new idea or way of doing something','חדשנות','a new idea, product or way of doing something',['tradition','imitation'],[
 ('This {innovation} saves time.','new idea or way of doing something','This tradition saves time.'),
 ('The award celebrates {innovation}.','new ideas and ways of doing things','The award celebrates imitation.'),
 ('We need more {innovation} in medicine.','new ideas and ways of doing things','We need more imitation in medicine.')]),
('extension','extra part added to a building','הרחבה','an extra part that is added to a building',['fence','garden'],[
 ('They built an {extension} behind the house.','extra part of the building','They built a fence behind the house.'),
 ('The {extension} contains a new kitchen.','extra part added to the building','The garden contains a new kitchen.'),
 ('Their home needs an {extension}.','extra part added to the building','Their home needs a garden.')]),
('transition','change from one state to another','מעבר','a change from one state, situation or activity to another',['delay','repetition'],[
 ('The {transition} from school to work was hard.','change','The delay from school to work was hard.'),
 ('We want a smooth {transition} to the new system.','change','We want a smooth repetition to the new system.'),
 ('The country is going through a {transition}.','change from one state to another','The country is going through a repetition.')]),
('efficiency','ability to work well without wasting time or energy','יעילות','the ability to do something well without wasting time, money or energy',['speed','size'],[
 ('The new machine improves {efficiency}.','the ability to work well without wasting energy','The new machine improves size.'),
 ('We measured the {efficiency} of the engine.','ability to work well without wasting energy','We measured the size of the engine.'),
 ('Her {efficiency} impressed the manager.','ability to work well without wasting time','Her speed impressed the manager.')]),
('membership','status of being a member','חברות','the status of belonging to a club or organization',['leadership','ownership'],[
 ('She applied for {membership} in the club.','the right to be a member','She applied for leadership in the club.'),
 ('His {membership} expires in June.','right to be a member','His ownership expires in June.'),
 ('The fee includes {membership} for one year.','the right to be a member','The fee includes leadership for one year.')]),
]
build(W,'scripts/packBatch79.json')
