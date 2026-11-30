import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('parameter','fixed limit or factor','פרמטר','a fixed limit or factor that defines how something works',['result','guess'],[
 ('Set each {parameter} before the test.','limiting factor','Set each result before the test.'),
 ('The project has strict {parameter} for cost.','limit','The project has strict guess for cost.'),
 ('Temperature is the key {parameter} here.','limiting factor','Temperature is the key guess here.')]),
('particle','tiny piece of matter','חלקיק','a very small piece of matter',['planet','wave'],[
 ('A dust {particle} floated in the light.','tiny piece','A dust planet floated in the light.'),
 ('Scientists study each {particle} closely.','tiny piece','Scientists study each planet closely.'),
 ('The smallest {particle} cannot be seen.','tiny piece','The smallest wave cannot be seen.')]),
('partition','division into parts','מחיצה','a wall or barrier that divides a space, or the act of dividing',['union','window'],[
 ('A glass {partition} separates the offices.','dividing wall','A glass union separates the offices.'),
 ('The {partition} of the country caused conflict.','splitting','The union of the country caused conflict.'),
 ('They built a {partition} in the room.','dividing wall','They built a union in the room.')]),
('physics','science of matter and energy','פיזיקה','the science of matter, energy, force and motion',['biology','history'],[
 ('She teaches {physics} at school.','science of matter and energy','She teaches history at school.'),
 ('He won a prize in {physics}.','science of matter and energy','He won a prize in biology.'),
 ('Basic {physics} explains why objects fall.','science of matter and energy','Basic history explains why objects fall.')]),
('planner','person or tool that organizes plans','מתכנן','a person or tool that organizes what is to be done',['critic','builder'],[
 ('The city {planner} designed new parks.','organizer','The city critic designed new parks.'),
 ('She wrote it in her daily {planner}.','organizing book','She wrote it in her daily critic.'),
 ('The wedding {planner} booked the hall.','organizer','The wedding builder booked the hall.')]),
('portrayal','way someone is shown','תיאור','the way a person or thing is shown in a film, book or picture',['opposite','rumor'],[
 ('The actor\'s {portrayal} was widely praised.','performance','The actor\'s rumor was widely praised.'),
 ('The book gives a fair {portrayal} of rural life.','picture','The book gives a fair rumor of rural life.'),
 ('Critics disliked the {portrayal} of women.','picture','Critics disliked the rumor of women.')]),
('practitioner','person who works in a field','מתרגל','a person who works in a profession such as medicine or law',['patient','student'],[
 ('The medical {practitioner} examined her.','working professional','The medical patient examined her.'),
 ('He is a skilled {practitioner} of law.','working professional','He is a skilled student of law.'),
 ('Each {practitioner} must have a license.','working professional','Each student must have a license.')]),
('prediction','statement about what will happen','תחזית','a statement about what you think will happen in the future',['memory','report'],[
 ('Her {prediction} came true.','forecast','Her memory came true.'),
 ('The scientists made a bold {prediction}.','forecast','The scientists made a bold report.'),
 ('No one believed his {prediction}.','forecast','No one believed his memory.')]),
('prejudice','unfair opinion without knowledge','דעה קדומה','an unfair opinion formed without enough knowledge',['respect','knowledge'],[
 ('He faced {prejudice} because of his accent.','unfair opinion','He faced respect because of his accent.'),
 ('Education can reduce {prejudice}.','unfair opinion','Education can reduce knowledge.'),
 ('The jury showed no {prejudice}.','unfair opinion','The jury showed no respect.')]),
('prevalence','how common something is','שכיחות','the fact of being common or widespread',['rarity','absence'],[
 ('The {prevalence} of the disease is rising.','commonness','The rarity of the disease is rising.'),
 ('Doctors studied the {prevalence} of obesity.','commonness','Doctors studied the absence of obesity.'),
 ('The {prevalence} of phones surprised her.','commonness','The rarity of phones surprised her.')]),
('productivity','amount produced for the work done','פריון','the rate at which work is done or goods are made',['laziness','waste'],[
 ('The new tools improved {productivity}.','output per worker','The new tools improved laziness.'),
 ('Workers\' {productivity} rose last year.','output','Workers\' waste rose last year.'),
 ('Good sleep boosts {productivity}.','output per worker','Good sleep boosts laziness.')]),
('projection','estimate of future amounts','תחזית','an estimate of what will happen based on current facts',['memory','result'],[
 ('The sales {projection} looks good.','estimate of the future','The sales memory looks good.'),
 ('The government released a new {projection}.','estimate of the future','The government released a new memory.'),
 ('Her {projection} was too hopeful.','estimate of the future','Her result was too hopeful.')]),
]
build(W,'scripts/packBatch102.json')
