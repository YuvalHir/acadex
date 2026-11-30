import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('recognition','public praise','הכרה','praise given to someone for their work or achievements',['payment','criticism'],[
 ('She deserves {recognition} for her work.','public praise','She deserves criticism for her work.'),
 ('The award gave him {recognition}.','public praise','The award gave him payment.'),
 ('Their efforts received little {recognition}.','public praise','Their efforts received little criticism.')]),
('assistance','help','סיוע','help that someone gives you',['advice','permission'],[
 ('Do you need any {assistance}?','help','Do you need any permission?'),
 ('Thank you for your {assistance}.','help','Thank you for your advice.'),
 ('She completed the task without {assistance}.','help','She completed the task without permission.')]),
('variation','difference','שונות','a difference in size, amount, form or other quality',['agreement','similarity'],[
 ('There is some {variation} in price.','difference','There is some agreement in price.'),
 ('We noticed a small {variation} in color.','difference','We noticed a small similarity in color.'),
 ('The chart shows {variation} between regions.','differences','The chart shows agreement between regions.')]),
('preparation','work done to get ready','הכנה','work you do before an event or task so you are ready for it',['celebration','delay'],[
 ('The exam requires careful {preparation}.','work to get ready','The exam requires careful celebration.'),
 ('They spent hours on {preparation}.','work to get ready','They spent hours on celebration.'),
 ('Good {preparation} made the trip easier.','work done to get ready','Good delay made the trip easier.')]),
('dispute','disagreement','מחלוקת','a serious disagreement or argument',['deal','promise'],[
 ('They settled the {dispute} peacefully.','disagreement','They settled the deal peacefully.'),
 ('A {dispute} over money divided the family.','disagreement','A promise over money divided the family.'),
 ('The workers are in a {dispute} with management.','disagreement','The workers are in a deal with management.')]),
('emphasis','special importance','דגש','special importance or attention given to something',['doubt','pressure'],[
 ('The course places {emphasis} on speaking.','special importance','The course places pressure on speaking.'),
 ('She placed more {emphasis} on safety.','special importance','She placed more doubt on safety.'),
 ('His {emphasis} was on practical skills.','main focus','His doubt was on practical skills.')]),
('entertainment','fun activities or performances','בידור','activities or performances that people enjoy for fun',['education','work'],[
 ('The hotel offers evening {entertainment}.','fun activities and performances','The hotel offers evening work.'),
 ('We spent little on {entertainment}.','fun activities','We spent little on education.'),
 ('Music is a popular form of {entertainment}.','fun','Music is a popular form of work.')]),
('framework','basic structure','מסגרת','a basic structure that supports a plan, system or set of ideas',['detail','exception'],[
 ('The report provides a {framework} for discussion.','basic structure','The report provides a detail for discussion.'),
 ('We need a clear {framework} for the project.','basic structure','We need a clear exception for the project.'),
 ('This law creates the {framework} for reform.','basic structure','This law creates the exception for reform.')]),
('phenomenon','event or fact that can be observed','תופעה','an event or fact that can be seen or studied',['theory','prediction'],[
 ('Scientists studied this natural {phenomenon}.','event','Scientists studied this natural prediction.'),
 ('The northern lights are a remarkable {phenomenon}.','event that can be observed','The northern lights are a remarkable theory.'),
 ('This {phenomenon} occurs every winter.','event','This prediction occurs every winter.')]),
('distinction','difference','הבחנה','a clear difference between two things',['connection','similarity'],[
 ('There is a clear {distinction} between the two.','difference','There is a clear connection between the two.'),
 ('She explained the {distinction} between fact and opinion.','difference','She explained the similarity between fact and opinion.'),
 ('This {distinction} is important.','difference','This connection is important.')]),
('satisfaction','pleasure from getting what you wanted','סיפוק','a feeling of pleasure because something is as good as you wanted',['disappointment','fear'],[
 ('Finishing the work gave her {satisfaction}.','a feeling of pleasure','Finishing the work gave her fear.'),
 ('He smiled with {satisfaction}.','pleasure','He smiled with disappointment.'),
 ('Customer {satisfaction} is our priority.','happiness with our service','Customer fear is our priority.')]),
('obligation','duty','חובה','something that you must do because of a law, rule or promise',['choice','privilege'],[
 ('You have an {obligation} to tell the truth.','important duty','You have a choice to tell the truth.'),
 ('She felt no {obligation} to stay.','duty','She felt no choice to stay.'),
 ('Paying taxes is a legal {obligation}.','duty','Paying taxes is a legal privilege.')]),
]
build(W,'scripts/packBatch80.json')
