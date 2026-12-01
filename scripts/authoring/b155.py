import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('media','news channels','תקשורת','newspapers, television and websites that give news to the public',['police','army'],[
 ('The {media} reported the story at once.','press','The police reported the story at once.'),
 ('The {media} loves a good scandal.','press','The army loves a good scandal.'),
 ('She spoke to the {media} after the game.','press','She spoke to the police after the game.')]),
('micro','very small','זעיר','very small',['giant','heavy'],[
 ('She got a {micro} loan to start a shop.','tiny','She got a giant loan to start a shop.'),
 ('Soil holds {micro}-organisms.', 'tiny', 'Soil holds giant-organisms.'),
 ('The {micro} chip fits on a fingertip.','tiny','The giant chip fits on a fingertip.')]),
('mid','center','אמצע','in the center of something',['front','back'],[
 ('She sat in the {mid} row.','center','She sat in the front row.'),
 ('The {mid} part of the book is slow.','center','The back part of the book is slow.'),
 ('Take the {mid} lane on the road.','center','Take the front lane on the road.')]),
('morphology','word-form study','מורפולוגיה','the study of how words are formed',['cooking','music'],[
 ('She studies {morphology} at the university.', 'word structure', 'She studies cooking at the university.'),
 ('The course covers {morphology} and grammar.', 'word structure', 'The course covers music and grammar.'),
 ('His book is about English {morphology}.', 'word structure', 'His book is about English music.')]),
('multi','many','רב','many, or more than one',['single','empty'],[
 ('This is a {multi}-purpose tool.','many','This is a single-purpose tool.'),
 ('She lives in a {multi}-story house.','many','She lives in a single-story house.'),
 ('The firm hired a {multi}-skilled worker.','many','The firm hired a single-skilled worker.')]),
('neo','new','חדש','new, or a new form of something',['old','dead'],[
 ('The building has a {neo}-classical front.','new','The building has a dead-classical front.'),
 ('He joined a {neo}-folk band.','new','He joined a dead-folk band.'),
 ('They love {neo}-soul music.','new','They love dead-soul music.')]),
('non','not','לא','not, used before a word',['very','most'],[
 ('She works for a {non}-profit group.','not-for','She works for a very-profit group.'),
 ('This pan is {non}-stick.','not','This pan is very-stick.'),
 ('The club is open to {non}-members too.','not','The club is open to most-members too.')]),
('orient','guide','להכווין','to show someone how a place or job works',['confuse','ignore'],[
 ('She will {orient} the new students.','guide','She will confuse the new students.'),
 ('They {orient} each new worker on day one.','guide','They ignore each new worker on day one.'),
 ('A map helps {orient} visitors in the city.','guide','A map helps confuse visitors in the city.')]),
('par','normal level','שווה','the usual or average level',['peak','top'],[
 ('She is on a {par} with the best.','level','She is on a peak with the best.'),
 ('His work was below {par} this week.','standard','His work was below top this week.'),
 ('I feel a bit under {par} today.','standard','I feel a bit under top today.')]),
]
build(W,'scripts/packBatch155.json')
