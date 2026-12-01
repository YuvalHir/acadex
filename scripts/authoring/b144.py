import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('molecular','of tiny particles','מולקולרי','related to molecules, the very small groups of atoms that make up matter',['global','visible'],[
 ('She works in {molecular} biology.','particle-level','She works in global biology.'),
 ('The test shows the {molecular} structure.','particle','The test shows the visible structure.'),
 ('He studies {molecular} change in water.','particle-level','He studies visible change in water.')]),
('morphological','of word or body shape','מורפולוגי','related to the form or structure of words or living things',['sound','color'],[
 ('The class covers {morphological} rules.','word-form','The class covers sound rules.'),
 ('There is one {morphological} difference between the species.','body-shape','There is one color difference between the species.'),
 ('Her paper is on {morphological} change.','form','Her paper is on color change.')]),
('multinational','in many countries','רב לאומי','working or involving people in many countries',['local','family'],[
 ('She works for one {multinational} company.','worldwide','She works for one local company.'),
 ('The {multinational} team spoke five languages.','worldwide','The family team spoke five languages.'),
 ('A {multinational} force kept the peace.','worldwide','A local force kept the peace.')]),
('nonlinear','not in a straight line','לא ליניארי','not following a straight line or a simple order',['straight','simple'],[
 ('The graph shows {nonlinear} growth.','curved','The graph shows straight growth.'),
 ('The story has a {nonlinear} plot.','jumbled','The story has a simple plot.'),
 ('They solved the {nonlinear} equation.','curved','They solved the simple equation.')]),
('phenomenal','amazing','יוצא דופן','so good or large that it is hard to believe',['weak','average'],[
 ('She gave one {phenomenal} performance.','amazing','She gave one weak performance.'),
 ('The team had {phenomenal} success.','amazing','The team had average success.'),
 ('He has {phenomenal} talent.','great','He has average talent.')]),
('phonological','of speech sounds','פונולוגי','related to the system of sounds in a language',['written','visual'],[
 ('She studies {phonological} rules.','sound','She studies written rules.'),
 ('The child has one {phonological} problem.','speech-sound','The child has one visual problem.'),
 ('We took a {phonological} test.','sound','We took a visual test.')]),
('importantly','what matters most','חשוב מכך','in a way that shows what matters most',['rarely','slowly'],[
 ('He spoke {importantly} about the plan.','seriously','He spoke slowly about the plan.'),
 ('She spoke {importantly} about the test.','seriously','She spoke slowly about the test.'),
 ('Wear a hat and, {importantly}, drink water.','most of all','Wear a hat and, rarely, drink water.')]),
('industrialize','build factories','להתיעש','to build many factories and make a country more developed',['farm','shrink'],[
 ('The country wants to {industrialize} fast.','build factories','The country wants to shrink fast.'),
 ('Towns began to {industrialize} in 1800.','build factories','Towns began to farm in 1800.'),
 ('Poor lands can {industrialize} with help.','build factories','Poor lands can farm with help.')]),
]
build(W,'scripts/packBatch144.json')
