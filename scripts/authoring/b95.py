import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('connotation','feeling or idea a word suggests','קונוטציה','an idea or feeling that a word suggests in addition to its meaning',['definition','spelling'],[
 ('The word has a negative {connotation}.','suggested feeling','The word has a negative definition.'),
 ('Each {connotation} changes the tone of the poem.','suggested feeling','Each spelling changes the tone of the poem.'),
 ('Writers choose words for their {connotation}.','suggested feeling','Writers choose words for their spelling.')]),
('criteria','standards used to judge','קריטריונים','the standards or rules used to judge something',['results','opinions'],[
 ('The {criteria} for the prize are strict.','standards','The results for the prize are strict.'),
 ('Applicants must meet all the {criteria}.','standards','Applicants must meet all the opinions.'),
 ('These {criteria} are used to rank schools.','standards','These opinions are used to rank schools.')]),
('descendent','person born into a later generation','צאצא','a person whose parents or grandparents lived long before',['ancestor','neighbor'],[
 ('He is a {descendent} of a famous king.','later family member','He is a neighbor of a famous king.'),
 ('Every {descendent} received a small gift.','later family member','Every neighbor received a small gift.'),
 ('She traced each {descendent} of the family.','later family member','She traced each ancestor of the family.')]),
('dominance','having the most power','דומיננטיות','a position of having more power or influence than others',['weakness','equality'],[
 ('The team\'s {dominance} lasted a decade.','top position','The team\'s weakness lasted a decade.'),
 ('The company has market {dominance}.','top position','The company has market equality.'),
 ('Lions show {dominance} over rivals.','power','Lions show weakness over rivals.')]),
('effectiveness','power to produce results','יעילות','the quality of producing the result you want',['failure','cost'],[
 ('The {effectiveness} of the drug was proven.','success','The failure of the drug was proven.'),
 ('Tests measured the {effectiveness} of the method.','success','Tests measured the cost of the method.'),
 ('Her {effectiveness} as a leader is clear.','success','Her failure as a leader is clear.')]),
('elasticity','ability to stretch and return','גמישות','the ability of a material to stretch and then return to its shape',['hardness','weight'],[
 ('Rubber has great {elasticity}.','stretchiness','Rubber has great hardness.'),
 ('The {elasticity} of the fabric makes it comfortable.','stretchiness','The weight of the fabric makes it comfortable.'),
 ('Tests measured the {elasticity} of the skin.','stretchiness','Tests measured the hardness of the skin.')]),
('elevation','height above sea level','גובה','the height of a place above sea level',['depth','width'],[
 ('The town sits at high {elevation}.','height','The town sits at high depth.'),
 ('Climbers feel tired at great {elevation}.','height','Climbers feel tired at great depth.'),
 ('The map shows the {elevation} of each peak.','height','The map shows the width of each peak.')]),
('elimination','removing completely','חיסול','the act of removing or getting rid of something completely',['addition','creation'],[
 ('The {elimination} of waste saved money.','removal','The addition of waste saved money.'),
 ('The team celebrated its {elimination} of errors.','removal','The team celebrated its creation of errors.'),
 ('The process of {elimination} left one answer.','removal','The process of creation left one answer.')]),
('emergence','coming into view','הופעה','the act of appearing or coming into existence',['disappearance','decline'],[
 ('The {emergence} of the internet changed life.','coming into being','The disappearance of the internet changed life.'),
 ('Scientists watched the {emergence} of new species.','coming into being','Scientists watched the decline of new species.'),
 ('The {emergence} of the sun lit the valley.','coming into view','The disappearance of the sun lit the valley.')]),
('emission','release of gas or energy','פליטה','the release of gas, light or heat into the air',['absorption','storage'],[
 ('Each factory must limit its {emission}.','release of gas','Each factory must limit its absorption.'),
 ('The new car has low {emission}.','release of gas','The new car has low absorption.'),
 ('Scientists measured the {emission} of heat.','release','Scientists measured the storage of heat.')]),
('enforcement','making people obey rules','אכיפה','the act of making sure people obey a law or rule',['violation','creation'],[
 ('The {enforcement} of the law is strict.','making people obey','The violation of the law is strict.'),
 ('Police handle the {enforcement} of traffic rules.','making people obey','Police handle the creation of traffic rules.'),
 ('Weak {enforcement} lets crime grow.','rule keeping','Weak violation lets crime grow.')]),
('entity','separate thing that exists','ישות','a thing that exists separately, such as a company or a group',['part','idea'],[
 ('The company is a separate legal {entity}.','existing thing','The company is a separate legal part.'),
 ('Each {entity} has its own rules.','existing thing','Each idea has its own rules.'),
 ('The bank is a single {entity}.','existing thing','The bank is a single part.')]),
]
build(W,'scripts/packBatch95.json')
