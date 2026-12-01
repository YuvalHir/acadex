import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('infectious','easy to catch','מדבק','able to spread from one person to another',['harmless','rare'],[
 ('The flu is very {infectious}.', 'contagious', 'The flu is very harmless.'),
 ('Stay home if you are {infectious}.', 'contagious', 'Stay home if you are harmless.'),
 ('He has one {infectious} laugh.', 'contagious', 'He has one harmless laugh.')]),
('infinite','without end','אינסופי','having no end or limit',['small','brief'],[
 ('The night sky seems {infinite}.','endless','The night sky seems small.'),
 ('She has {infinite} patience.','endless','She has brief patience.'),
 ('Numbers go on in an {infinite} line.','endless','Numbers go on in a brief line.')]),
('influential','having great effect','משפיע','having a strong effect on how people think or act',['useless','quiet'],[
 ('She is a very {influential} writer.','powerful','She is a very useless writer.'),
 ('He gave one {influential} speech.','powerful','He gave one quiet speech.'),
 ('The book was highly {influential}.','powerful','The book was highly useless.')]),
('intensive','very strong and focused','אינטנסיבי','involving a lot of effort or work in a short time',['relaxed','weak'],[
 ('He took one {intensive} course in French.','tough','He took one relaxed course in French.'),
 ('The patient is in {intensive} care.', 'critical', 'The patient is in weak care.'),
 ('They did {intensive} training for weeks.','tough','They did relaxed training for weeks.')]),
('intermediate','in the middle','ביניים','at a level between beginner and advanced',['beginner','final'],[
 ('She joined the {intermediate} class.','middle','She joined the final class.'),
 ('His English is at the {intermediate} level.','middle','His English is at the final level.'),
 ('This book is for {intermediate} students.','middle','This book is for final students.')]),
('oral','spoken','בעל פה','spoken and not written, or related to the mouth',['written','silent'],[
 ('The exam has one {oral} part.','spoken','The exam has one written part.'),
 ('Brush your teeth for good {oral} health.','mouth','Brush your teeth for good silent health.'),
 ('The tale is one {oral} tradition.','spoken','The tale is one silent tradition.')]),
('motive','reason for acting','מניע','the reason why someone does something',['result','crime'],[
 ('The police could not find a {motive}.','reason','The police could not find a result.'),
 ('Money was his only {motive}.','reason','Money was his only crime.'),
 ('What was her {motive} for lying?','reason','What was her result for lying?')]),
('parenthesis','curved bracket','סוגריים','a curved mark ( ) used to add extra information in writing',['comma','quote'],[
 ('Close the {parenthesis} at the end.','bracket','Close the comma at the end.'),
 ('She put the date in a {parenthesis}.','bracket','She put the date in a quote.'),
 ('He forgot the second {parenthesis}.','bracket','He forgot the second comma.')]),
]
build(W,'scripts/packBatch139.json')
