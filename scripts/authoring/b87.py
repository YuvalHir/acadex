import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('equation','math statement that two things are equal','משוואה','a statement in math that two amounts are equal',['sentence','graph'],[
 ('The student solved the {equation}.','math statement','The student solved the sentence.'),
 ('This {equation} has two unknown numbers.','math statement','This graph has two unknown numbers.'),
 ('She wrote the {equation} on the board.','math statement','She wrote the graph on the board.')]),
('gesture','movement that shows a meaning','מחווה','a movement of the hand or body that shows a feeling or idea',['word','sound'],[
 ('He made a friendly {gesture}.','hand movement','He made a friendly word.'),
 ('The {gesture} told us to stop.','hand movement','The sound told us to stop.'),
 ('A simple {gesture} can show respect.','body movement','A simple word can show respect.')]),
('inflation','general rise in prices','אינפלציה','a general rise in the prices of goods and services',['growth','tax'],[
 ('Rising {inflation} makes food more expensive.','general price growth','Rising tax makes food more expensive.'),
 ('The bank is trying to control {inflation}.','rising prices','The bank is trying to control tax.'),
 ('High {inflation} hurts people on low incomes.','rising prices','High tax hurts people on low incomes.')]),
('therapy','treatment for an illness','טיפול','a treatment that helps a person recover from an illness or problem',['disease','injury'],[
 ('She started {therapy} after the accident.','treatment','She started injury after the accident.'),
 ('The {therapy} helped him walk again.','treatment','The disease helped him walk again.'),
 ('Speech {therapy} improved her voice.','treatment','Speech disease improved her voice.')]),
('fortune','large amount of money','הון','a very large amount of money',['debt','budget'],[
 ('He made a {fortune} in business.','huge amount of money','He made a debt in business.'),
 ('The house cost a {fortune}.','huge amount of money','The house cost a debt.'),
 ('She spent a {fortune} on clothes.','huge amount of money','She spent a budget on clothes.')]),
('participation','taking part in something','השתתפות','the act of taking part in an activity',['absence','observation'],[
 ('Student {participation} is part of the grade.','active taking part','Student absence is part of the grade.'),
 ('Your {participation} in the study is voluntary.','taking part','Your absence in the study is voluntary.'),
 ('The teacher encouraged class {participation}.','taking part','The teacher encouraged class absence.')]),
('clause','part of a contract or sentence','סעיף','a separate part of a contract, law or sentence',['title','signature'],[
 ('The contract has a {clause} about payment.','separate part','The contract has a title about payment.'),
 ('She read the {clause} carefully.','separate part','She read the signature carefully.'),
 ('This {clause} protects the tenant.','separate part','This signature protects the tenant.')]),
('maintenance','keeping something in good condition','תחזוקה','the work needed to keep something in good condition',['damage','purchase'],[
 ('The road needs regular {maintenance}.','repair work','The road needs regular damage.'),
 ('The {maintenance} of the building is costly.','upkeep','The damage of the building is costly.'),
 ('The machine requires careful {maintenance}.','repair work','The machine requires careful purchase.')]),
('genetic','related to genes','גנטי','connected with genes, the parts of cells that pass traits from parents',['social','cultural'],[
 ('The disease is {genetic}.','inherited','The disease is social.'),
 ('Her eye color is {genetic}.','inherited','Her eye color is cultural.'),
 ('The condition is partly {genetic}.','related to genes','The condition is partly social.')]),
('literary','related to literature','ספרותי','connected with books, poems and other writing',['scientific','musical'],[
 ('The style of the book is {literary}.','related to books','The style of the book is scientific.'),
 ('Her interests are mostly {literary}.','about books and writing','Her interests are mostly musical.'),
 ('The prize is {literary}.','for books and writing','The prize is scientific.')]),
('classical','of ancient Greece or Rome or traditional','קלאסי','traditional in style, or connected with ancient Greece and Rome',['modern','casual'],[
 ('The building is {classical} in style.','ancient in style','The building is modern in style.'),
 ('His taste in music is {classical}.','traditional','His taste in music is casual.'),
 ('The architecture is {classical}.','ancient in style','The architecture is modern.')]),
('psychological','related to the mind','פסיכולוגי','connected with the mind and how people think and feel',['physical','legal'],[
 ('The effects of stress are {psychological}.','related to the mind','The effects of stress are physical.'),
 ('Her pain was mostly {psychological}.','in the mind','Her pain was mostly physical.'),
 ('The damage was {psychological}.','mental','The damage was legal.')]),
]
build(W,'scripts/packBatch87.json')
