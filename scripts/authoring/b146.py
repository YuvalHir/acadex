import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('personnel','staff of a place','צוות','the people who work for a company or army',['guest','owner'],[
 ('All hotel {personnel} wear a badge.','staff','All hotel guests wear a badge.'),
 ('The base has ten thousand {personnel}.','workers','The base has ten thousand guests.'),
 ('Only authorized {personnel} may enter.','staff','Only authorized guests may enter.')]),
('dialog','conversation','דיאלוג','a talk between two or more people, or a talk to solve a problem',['monologue','silence'],[
 ('The two sides opened a {dialog}.','talk','The two sides opened a silence.'),
 ('The book has a lot of {dialog}.','talk','The book has a lot of silence.'),
 ('A good {dialog} can fix the problem.','talk','A good silence can fix the problem.')]),
('dependent','relying on others','תלוי','needing someone or something else for support',['free','proud'],[
 ('The child is {dependent} on her parents.','reliant','The child is proud on her parents.'),
 ('The farm is {dependent} on rain.','reliant','The farm is free on rain.'),
 ('He is one {dependent} person.','needy','He is one free person.')]),
('consequently','as a result','כתוצאה מכך','as a result of what was just said',['luckily','however'],[
 ('She was late and, {consequently}, missed the bus.','so','She was late and, luckily, missed the bus.'),
 ('It rained all day and {consequently} we stayed in.','so','It rained all day and however we stayed in.'),
 ('He lost his key and {consequently} waited outside.','so','He lost his key and luckily waited outside.')]),
('regardless','without caring','בלי קשר','without being affected by something',['because','although'],[
 ('We will go {regardless} of the weather.','in spite','We will go because of the weather.'),
 ('He ran {regardless} of the pain.','in spite','He ran because of the pain.'),
 ('Prices are the same {regardless} of size.','in spite','Prices are the same because of size.')]),
('subsequently','afterward','לאחר מכן','at a later time than something else',['previously','never'],[
 ('She was {subsequently} hired by the firm.','later','She was previously hired by the firm.'),
 ('He left and {subsequently} wrote a book.','afterward','He left and previously wrote a book.'),
 ('The bridge was {subsequently} closed.','later','The bridge was previously closed.')]),
('potentially','possibly','פוטנציאלית','in a way that could happen but has not yet',['certainly','never'],[
 ('The storm is {potentially} dangerous.','possibly','The storm is certainly dangerous.'),
 ('This is {potentially} a big problem.','possibly','This is certainly a big problem.'),
 ('The test is {potentially} useful.','possibly','The test is never useful.')]),
('literally','exactly as said','פשוטו כמשמעו','in the exact meaning of the words',['loosely','rarely'],[
 ('He {literally} jumped for joy.','truly','He loosely jumped for joy.'),
 ('She took the advice {literally}.','word for word','She took the advice loosely.'),
 ('The pot was {literally} on fire.','truly','The pot was rarely on fire.')]),
]
build(W,'scripts/packBatch146.json')
