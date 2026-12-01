import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('absorption','soaking up','ספיגה','the process of taking in a liquid, gas or energy',['release','loss'],[
 ('The towel is good at water {absorption}.', 'uptake', 'The towel is good at water release.'),
 ('Plants need the {absorption} of light.', 'uptake', 'Plants need the loss of light.'),
 ('Fast {absorption} makes the medicine work.', 'uptake', 'Fast loss makes the medicine work.')]),
('hepatitis','liver disease','דלקת כבד','a serious illness of the liver',['flu','cold'],[
 ('He caught {hepatitis} on the trip.','liver illness','He caught flu on the trip.'),
 ('There is a vaccine against {hepatitis}.','liver illness','There is a vaccine against flu.'),
 ('The doctor tested her for {hepatitis}.','liver illness','The doctor tested her for a cold.')]),
('industrialization','growth of factories','תיעוש','the process of building many factories in a country',['farming','decline'],[
 ('The {industrialization} of the country was fast.','factory growth','The farming of the country was fast.'),
 ('Rapid {industrialization} polluted the river.','factory growth','Rapid decline polluted the river.'),
 ('The {industrialization} brought workers to the cities.','factory growth','The farming brought workers to the cities.')]),
('inhibition','holding back','עיכוב','a feeling that stops you from doing what you want',['courage','freedom'],[
 ('She lost her {inhibition} after a drink.','shyness','She lost her courage after a drink.'),
 ('He sang without {inhibition}.','shyness','He sang without freedom.'),
 ('Fear can cause {inhibition} in children.','holding back','Fear can cause freedom in children.')]),
('initiation','starting','חניכה','the act of beginning something, or joining a group with a ceremony',['ending','exit'],[
 ('The {initiation} ceremony was fun.','welcome','The ending ceremony was fun.'),
 ('The {initiation} of the plan took a month.','start','The exit of the plan took a month.'),
 ('A short {initiation} was held for new members.','welcome','A short exit was held for new members.')]),
('inversion','turning upside down','היפוך','a change that turns something upside down or reverses it',['repeat','growth'],[
 ('The photo shows one {inversion} of the colors.','reversal','The photo shows one repeat of the colors.'),
 ('There is one {inversion} of the roles.','reversal','There is one growth of the roles.'),
 ('The {inversion} of the cup spilled the milk.','flip','The growth of the cup spilled the milk.')]),
('displacement','moving from place','עקירה','the act of moving something or someone from the usual place',['return','arrival'],[
 ('War caused the {displacement} of many families.', 'forced removal', 'War caused the return of many families.'),
 ('The {displacement} of the bone caused pain.','shift','The arrival of the bone caused pain.'),
 ('Rising seas may cause the {displacement} of villages.', 'forced removal', 'Rising seas may cause the return of villages.')]),
('equivalence','being equal','שקילות','the state of being equal in value or meaning',['difference','gap'],[
 ('There is no {equivalence} between the two words.','match','There is no difference between the two words.'),
 ('They proved the {equivalence} of the two ideas.','sameness','They proved the gap of the two ideas.'),
 ('Her degree has {equivalence} abroad.','equal value','Her degree has gap abroad.')]),
]
build(W,'scripts/packBatch142.json')
