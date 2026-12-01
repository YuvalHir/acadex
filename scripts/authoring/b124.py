import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('denominator','bottom number of a fraction','מכנה','the number under the line in a fraction',['sum','answer'],[
 ('In one half, two is the {denominator}.','bottom number','In one half, two is the sum.'),
 ('Find the common {denominator} before you add.','bottom number','Find the common answer before you add.'),
 ('The {denominator} cannot be zero.','bottom number','The answer cannot be zero.')]),
('confound','confuse','לבלבל','to confuse or surprise someone so they cannot think clearly',['help','guide'],[
 ('The strange results {confound} scientists.','puzzle','The strange results help scientists.'),
 ('His sudden silence will {confound} everyone.','puzzle','His sudden silence will guide everyone.'),
 ('Do not let small details {confound} you.','confuse','Do not let small details help you.')]),
('congruent','exactly the same in shape','חופף','having exactly the same shape and size',['different','unequal'],[
 ('The two triangles are {congruent}.','identical','The two triangles are different.'),
 ('Draw two {congruent} circles.','identical','Draw two different circles.'),
 ('The shapes are {congruent}, so they match exactly.','identical','The shapes are unequal, so they match exactly.')]),
('cyclic','repeating in a cycle','מחזורי','happening again and again in the same order',['random','single'],[
 ('The seasons follow a {cyclic} pattern.','repeating','The seasons follow a random pattern.'),
 ('Business has a {cyclic} rhythm.','repeating','Business has a random rhythm.'),
 ('The tide is {cyclic}.','repeating','The tide is random.')]),
('diagnostic','used to find problems','אבחוני','used to find out what is wrong',['decorative','tasty'],[
 ('The doctor ordered a {diagnostic} test.','screening','The doctor ordered a decorative test.'),
 ('The mechanic used a {diagnostic} tool.','screening','The mechanic used a decorative tool.'),
 ('The {diagnostic} report showed no problems.','inspection','The tasty report showed no problems.')]),
('developmental','about growth','התפתחותי','relating to how someone or something grows and changes',['final','static'],[
 ('The child reached a new {developmental} stage.','growth','The child reached a new final stage.'),
 ('She studies {developmental} biology.','growth','She studies static biology.'),
 ("The doctor checked the baby's {developmental} progress.",'growth',"The doctor checked the baby's final progress.")]),
('demonstrator','person who shows how','מדגים','a person who shows how something works',['viewer','buyer'],[
 ('The {demonstrator} showed how the machine works.','presenter','The viewer showed how the machine works.'),
 ('The lab has a friendly {demonstrator}.','guide','The lab has a friendly buyer.'),
 ('The {demonstrator} held up the new phone.','presenter','The buyer held up the new phone.')]),
('descriptor','label that describes','מתאר','a word or label that describes something',['tool','rock'],[
 ('Choose a {descriptor} for each photo.','label','Choose a tool for each photo.'),
 ('Each {descriptor} should be short.','label','Each tool should be short.'),
 ('The file has a clear {descriptor}.','label','The file has a clear rock.')]),
]
build(W,'scripts/packBatch124.json')
