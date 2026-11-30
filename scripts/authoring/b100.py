import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('matrix','grid of numbers or a surrounding structure','מטריצה','a grid of numbers in rows and columns used in math',['circle','list'],[
 ('The student multiplied the {matrix}.','grid of numbers','The student multiplied the circle.'),
 ('Each row of the {matrix} has three numbers.','grid of numbers','Each row of the list has three numbers.'),
 ('The program stores data in a {matrix}.','grid of numbers','The program stores data in a circle.')]),
('messenger','person who carries a message','שליח','a person who carries messages or packages',['receiver','writer'],[
 ('The {messenger} delivered the letter.','carrier of messages','The receiver delivered the letter.'),
 ('A young {messenger} ran to the castle.','carrier of messages','A young writer ran to the castle.'),
 ('The king sent a {messenger} to the border.','carrier of messages','The king sent a writer to the border.')]),
('metabolism','body processes that turn food into energy','חילוף חומרים','the chemical processes that turn food into energy in the body',['appetite','posture'],[
 ('Exercise speeds up your {metabolism}.','body energy process','Exercise speeds up your appetite.'),
 ('Her {metabolism} is slow.','body energy process','Her posture is slow.'),
 ('Age affects {metabolism}.','body energy process','Age affects posture.')]),
('metaphor','figure of speech comparing things','מטפורה','a way of describing something by saying it is something else',['fact','definition'],[
 ('The poet used a clever {metaphor}.','figure of speech','The poet used a clever fact.'),
 ('"Life is a journey" is a common {metaphor}.','figure of speech','"Life is a journey" is a common definition.'),
 ('The {metaphor} made the idea vivid.','figure of speech','The definition made the idea vivid.')]),
('methodology','system of methods','מתודולוגיה','the system of methods used in a study or activity',['conclusion','result'],[
 ('The paper explains its {methodology}.','system of methods','The paper explains its conclusion.'),
 ('Critics questioned the {methodology} of the study.','system of methods','Critics questioned the result of the study.'),
 ('Each team chose its own {methodology}.','system of methods','Each team chose its own conclusion.')]),
('migration','movement from one place to another','הגירה','the movement of people or animals from one place to another',['settlement','rest'],[
 ('Bird {migration} begins in autumn.','seasonal movement','Bird settlement begins in autumn.'),
 ('The {migration} of workers changed the city.','movement','The settlement of workers changed the city.'),
 ('Mass {migration} followed the war.','movement of people','Mass rest followed the war.')]),
('mobility','ability to move','ניידות','the ability to move or travel easily',['stillness','weakness'],[
 ('Age reduces {mobility}.','ability to move','Age reduces stillness.'),
 ('The patient has limited {mobility}.','ability to move','The patient has limited weakness.'),
 ('Cities must improve urban {mobility}.','ease of travel','Cities must improve urban stillness.')]),
('modification','small change','שינוי','a small change made to improve something',['original','repetition'],[
 ('The design needed one {modification}.','small change','The design needed one repetition.'),
 ('This {modification} makes the engine quieter.','small change','This repetition makes the engine quieter.'),
 ('Each {modification} was tested carefully.','small change','Each repetition was tested carefully.')]),
('momentum','force of movement or progress','תנופה','the force that keeps something moving or growing',['delay','stillness'],[
 ('The team gained {momentum} after the win.','forward force','The team gained delay after the win.'),
 ('The ball lost its {momentum}.','forward force','The ball lost its stillness.'),
 ('The campaign has strong {momentum}.','forward force','The campaign has strong delay.')]),
('monopoly','sole control of a market','מונופול','complete control of a product or service by one company',['competition','partnership'],[
 ('The firm holds a {monopoly} on the market.','sole control','The firm holds a competition on the market.'),
 ('The law ended the {monopoly}.','sole control','The law ended the competition.'),
 ('A {monopoly} lets one company set high prices.','sole control','A competition lets one company set high prices.')]),
('morality','sense of right and wrong','מוסריות','principles about what is right and wrong',['crime','fashion'],[
 ('The film raises questions about {morality}.','sense of right and wrong','The film raises questions about crime.'),
 ('Public {morality} changes over time.','sense of right and wrong','Public fashion changes over time.'),
 ('She teaches {morality} to children.','sense of right and wrong','She teaches fashion to children.')]),
('mortality','condition of being certain to die','תמותה','the fact that all living things must die, or the death rate',['health','birth'],[
 ('Child {mortality} has fallen.','death rate','Child health has fallen.'),
 ('The old man thought about his {mortality}.','certainty of death','The old man thought about his birth.'),
 ('Hospitals track {mortality} each year.','death rate','Hospitals track birth each year.')]),
]
build(W,'scripts/packBatch100.json')
