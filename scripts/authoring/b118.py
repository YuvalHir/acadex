import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('agile','quick and light','זריז','able to move quickly and easily',['clumsy','slow'],[
 ('The cat is very {agile}.','nimble','The cat is very clumsy.'),
 ('The {agile} dancer jumped across the stage.','nimble','The clumsy dancer jumped across the stage.'),
 ('Young goats are {agile} climbers.','nimble','Young goats are clumsy climbers.')]),
('smart','clever','חכם','having a quick and good mind',['foolish','lazy'],[
 ('She is a {smart} student.','clever','She is a foolish student.'),
 ('That was a {smart} idea.','clever','That was a foolish idea.'),
 ('He made a {smart} choice.','wise','He made a lazy choice.')]),
('upset','sad and unhappy','נסער','unhappy or worried because something bad happened',['happy','calm'],[
 ('He was {upset} about the news.','sad','He was happy about the news.'),
 ('She looked very {upset} after the test.','sad','She looked very happy after the test.'),
 ('The {upset} child cried loudly.','sad','The calm child cried loudly.')]),
('march','walk in step','לצעוד','to walk with regular steps, often in a group',['sit','float'],[
 ('The soldiers {march} through the town.','walk in step','The soldiers float through the town.'),
 ('Thousands will {march} to the capital.','walk','Thousands will float to the capital.'),
 ('Students {march} in the parade.','walk in step','Students sit in the parade.')]),
('flash','quick light','הבזק','a sudden bright light that lasts a very short time',['shadow','sound'],[
 ('We saw a {flash} in the sky.','quick light','We saw a shadow in the sky.'),
 ('A bright {flash} came before the thunder.','light','A bright shadow came before the thunder.'),
 ('The {flash} lit up the room.','quick light','The shadow lit up the room.')]),
('scan','look over quickly','לסרוק','to look quickly over something to find what you need',['ignore','buy'],[
 ('Please {scan} the list for your name.','skim','Please ignore the list for your name.'),
 ('He will {scan} the crowd for his friend.','search','He will ignore the crowd for his friend.'),
 ('She likes to {scan} headlines.','skim','She likes to ignore headlines.')]),
('extract','pull out','לחלץ','to take something out of a place, often with effort',['insert','hide'],[
 ('The dentist will {extract} the tooth.','pull out','The dentist will insert the tooth.'),
 ('Scientists {extract} oil from seeds.','obtain','Scientists hide oil from seeds.'),
 ('We can {extract} juice from the fruit.','squeeze','We can hide juice from the fruit.')]),
]
build(W,'scripts/packBatch118.json')
