import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('qualitative','about quality, not numbers','איכותני','about the quality of things, not numbers',['numerical','measured'],[
 ('They ran a {qualitative} study based on interviews.','descriptive','They ran a numerical study based on interviews.'),
 ('She prefers {qualitative} research to surveys.','descriptive','She prefers numerical research to surveys.'),
 ('The {qualitative} data came from open answers.','descriptive','The numerical data came from open answers.')]),
('quantitative','about numbers and amounts','כמותי','about numbers and amounts that can be measured',['descriptive','verbal'],[
 ('The team did a {quantitative} analysis of sales.','number-based','The team did a descriptive analysis of sales.'),
 ('She prefers {quantitative} methods in science.','number-based','She prefers verbal methods in science.'),
 ('The {quantitative} results were clear.','number-based','The descriptive results were clear.')]),
('quantum','of the tiniest particles','קוונטי','relating to the behavior of the smallest particles',['giant','classical'],[
 ('He studies {quantum} physics at university.','atom-scale','He studies giant physics at university.'),
 ('The {quantum} computer solved the problem.','atom-scale','The classical computer solved the problem.'),
 ('A {quantum} theory explains how atoms behave.','particle','A classical theory explains how atoms behave.')]),
('residual','left over','שיורי','remaining after the main part has gone',['main','total'],[
 ('There was some {residual} heat in the oven.','leftover','There was some main heat in the oven.'),
 ('The test found {residual} chemicals in the water.','leftover','The test found main chemicals in the water.'),
 ('Her {residual} anger lasted for days.','leftover','Her total anger lasted for days.')]),
('respiratory','of breathing','נשימתי','relating to breathing',['digestive','mental'],[
 ('He has a {respiratory} illness.','breathing','He has a digestive illness.'),
 ('The {respiratory} system includes the lungs.','breathing','The digestive system includes the lungs.'),
 ('Smoke can cause {respiratory} problems.','breathing','Smoke can cause digestive problems.')]),
('revolutionary','completely new and different','מהפכני','completely new and different from what came before',['traditional','minor'],[
 ('The phone had a {revolutionary} design.','brand-new','The phone had a traditional design.'),
 ('It was a {revolutionary} idea in its time.','brand-new','It was a traditional idea in its time.'),
 ('They developed a {revolutionary} treatment.','brand-new','They developed a traditional treatment.')]),
('semantic','about meaning in language','סמנטי','relating to the meaning of words and sentences',['spelling','visual'],[
 ('The two words have a {semantic} difference.','meaning','The two words have a spelling difference.'),
 ('She studies {semantic} change in old languages.','meaning','She studies visual change in old languages.'),
 ('This is a {semantic} problem, not a factual one.','meaning','This is a visual problem, not a factual one.')]),
('singular','single, one only','יחיד','being only one, not plural',['plural','common'],[
 ('The word "mouse" is {singular}.','single','The word "mouse" is plural.'),
 ('Use the {singular} form of the noun here.','single','Use the plural form of the noun here.'),
 ('"Child" is {singular}, and "children" is plural.','one','"Child" is plural, and "children" is plural.')]),
('unemployed','without a job','מובטל','without a paid job',['retired','busy'],[
 ('He has been {unemployed} for six months.','jobless','He has been retired for six months.'),
 ('The {unemployed} workers asked for help.','jobless','The retired workers asked for help.'),
 ('Many young people are {unemployed} here.','jobless','Many young people are busy here.')]),
('ultimate','final or greatest','אולטימטיבי','last, or the greatest of its kind',['first','minor'],[
 ('The {ultimate} goal is to win the cup.','final','The first goal is to win the cup.'),
 ('This is the {ultimate} test of skill.','greatest','This is the minor test of skill.'),
 ('Their {ultimate} aim is peace.','final','Their minor aim is peace.')]),
('tense','nervous and not relaxed','מתוח','nervous, worried, and unable to relax',['relaxed','happy'],[
 ('The room was {tense} before the vote.','nervous','The room was relaxed before the vote.'),
 ('She felt {tense} about the exam.','nervous','She felt happy about the exam.'),
 ('There was a {tense} silence at dinner.','nervous','There was a happy silence at dinner.')]),
('sniff','smell with short breaths','הרחה','to breathe in through the nose to smell something',['ignore','lick'],[
 ('The dog began to {sniff} the bag.','smell','The dog began to ignore the bag.'),
 ('He bent down to {sniff} the flower.','smell','He bent down to lick the flower.'),
 ('Please {sniff} the milk before you drink it.','smell','Please ignore the milk before you drink it.')]),
]
build(W,'scripts/packBatch109.json')
