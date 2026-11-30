import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('depression','long period of deep sadness','דיכאון','a medical condition of deep sadness and loss of energy',['joy','anger'],[
 ('She was treated for {depression}.','deep sadness','She was treated for joy.'),
 ('Her {depression} made daily tasks feel impossible.','deep sadness','Her anger made daily tasks feel impossible.'),
 ('His {depression} lasted for months.','deep sadness','His anger lasted for months.')]),
('strain','pressure that causes stress or damage','לחץ','a state of stress or pressure that is hard to bear',['relief','comfort'],[
 ('The long hours put a {strain} on her health.','heavy pressure','The long hours put a relief on her health.'),
 ('The bridge cracked under the {strain}.','heavy pressure','The bridge cracked under the relief.'),
 ('Money problems caused {strain} in their marriage.','stress','Money problems caused comfort in their marriage.')]),
('statistic','number that describes a fact','נתון','a number that shows a fact about a large group',['opinion','story'],[
 ('That {statistic} surprised the experts.','number','That opinion surprised the experts.'),
 ('The report gave one striking {statistic}.','number','The report gave one striking story.'),
 ('Each {statistic} comes from a national survey.','number','Each opinion comes from a national survey.')]),
('broadcast','program sent out on TV or radio','שידור','a program that is sent out on television or radio',['letter','recording'],[
 ('The live {broadcast} began at noon.','TV or radio program','The live letter began at noon.'),
 ('Millions watched the {broadcast}.','TV program','Millions watched the recording.'),
 ('The {broadcast} was about the election.','radio program','The letter was about the election.')]),
('gender','state of being male or female','מגדר','the state of being male, female or another identity',['age','height'],[
 ('The form asks for your {gender}.','identity as male or female','The form asks for your age.'),
 ('There is no difference by {gender} in the results.','male or female identity','There is no difference by height in the results.'),
 ('The study included {gender} and age.','male or female identity','The study included height and age.')]),
('mate','partner or friend','בן זוג','a close friend or a partner',['enemy','stranger'],[
 ('Birds often keep the same {mate} for life.','partner','Birds often keep the same enemy for life.'),
 ('He is my best {mate}.','friend','He is my best enemy.'),
 ('She went out with her school {mate}.','close friend','She went out with her school stranger.')]),
('charm','pleasing quality that attracts people','קסם','a quality that makes people like you',['rudeness','weakness'],[
 ('He won them over with his {charm}.','pleasing manner','He won them over with his rudeness.'),
 ('The old town has great {charm}.','attractive quality','The old town has great weakness.'),
 ('Her {charm} made her popular.','pleasing manner','Her rudeness made her popular.')]),
('compound','substance made of joined parts','תרכובת','a substance made of two or more elements joined together',['element','tool'],[
 ('Water is a {compound} of hydrogen and oxygen.','substance made of joined parts','Water is a tool of hydrogen and oxygen.'),
 ('The chemist tested the {compound}.','joined substance','The chemist tested the tool.'),
 ('This {compound} is used in medicine.','joined substance','This tool is used in medicine.')]),
('divorce','legal end of a marriage','גירושין','the legal end of a marriage',['wedding','engagement'],[
 ('They filed for {divorce} last year.','legal end of their marriage','They filed for wedding last year.'),
 ('The {divorce} was difficult for the children.','legal end of the marriage','The wedding was difficult for the children.'),
 ('She went through a painful {divorce}.','end of her marriage','She went through a painful engagement.')]),
('slave','person owned by another','עבד','a person who is legally owned by another person and forced to work',['master','citizen'],[
 ('The {slave} was forced to work without pay.','person owned by another','The master was forced to work without pay.'),
 ('He was born a {slave}.','person owned by another','He was born a citizen.'),
 ('The {slave} dreamed of freedom.','person owned by another','The master dreamed of freedom.')]),
('deficit','shortage of money','גירעון','the amount by which money spent is greater than money received',['surplus','profit'],[
 ('The country has a large budget {deficit}.','shortage of money','The country has a large budget surplus.'),
 ('The {deficit} grew this year.','money shortage','The profit grew this year.'),
 ('They tried to reduce the {deficit}.','money shortage','They tried to reduce the surplus.')]),
('insight','deep understanding','תובנה','a clear and deep understanding of something',['confusion','guess'],[
 ('The book gives valuable {insight} into history.','deep understanding','The book gives valuable confusion into history.'),
 ('Her {insight} solved the problem.','deep understanding','Her guess solved the problem.'),
 ('The study offers new {insight} into the brain.','deep understanding','The study offers new confusion into the brain.')]),
]
build(W,'scripts/packBatch85.json')
