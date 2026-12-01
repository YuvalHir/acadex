import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('directive','official order','הנחיה רשמית','an official order that tells people what to do',['request','gift'],[
 ('The boss sent one {directive} to all staff.','order','The boss sent one gift to all staff.'),
 ('A new {directive} bans plastic bags.','order','A new gift bans plastic bags.'),
 ('The staff followed the {directive}.','order','The staff followed the request.')]),
('derivative','taken from another','נגזרת','made from something else and not new or original',['original','new'],[
 ('The film felt {derivative} and dull.','unoriginal','The film felt original and dull.'),
 ('His songs are {derivative}.','copied','His songs are new.'),
 ('This is one {derivative} work.','unoriginal','This is one original work.')]),
('corpus','body of texts','קורפוס','a large collection of written texts used for study',['letter','word'],[
 ('The study used a large {corpus} of news.','collection','The study used a large letter of news.'),
 ('She built one {corpus} of old poems.','collection','She built one word of old poems.'),
 ('The {corpus} has ten million words.','collection','The letter has ten million words.')]),
('entrant','one who enters','משתתף','a person or team that enters a contest or a place',['winner','judge'],[
 ('Every {entrant} got a free shirt.','competitor','Every judge got a free shirt.'),
 ('The youngest {entrant} was only nine.','competitor','The youngest winner was only nine.'),
 ('One {entrant} dropped out of the race.','competitor','One judge dropped out of the race.')]),
('goodness','being good','טוב לב','the quality of being kind and good',['evil','anger'],[
 ('We believe in the {goodness} of people.','kindness','We believe in the evil of people.'),
 ('Her {goodness} touched everyone.','kindness','Her anger touched everyone.'),
 ('He shows great {goodness} to animals.','kindness','He shows great anger to animals.')]),
('lexical','of words','לקסיקלי','related to the words of a language',['musical','visual'],[
 ('The test measures {lexical} knowledge.','word','The test measures musical knowledge.'),
 ('There is one {lexical} difference.','word','There is one visual difference.'),
 ('She studies {lexical} change.','word','She studies visual change.')]),
('orientation','direction faced','אוריינטציה','the direction that something faces, or a person\u2019s basic leanings',['confusion','departure'],[
 ('The {orientation} of the house is south.','direction','The confusion of the house is south.'),
 ('New students attend one {orientation} day.','intro','New students attend one departure day.'),
 ('The chart has a wide {orientation}.','layout','The chart has a wide confusion.')]),
('substrate','base layer','מצע','the layer that lies under something else',['top','roof'],[
 ('The plant roots grow in the {substrate}.','soil','The plant roots grow in the top.'),
 ('The paint sticks to the {substrate}.','base','The paint sticks to the roof.'),
 ('Sand is one common {substrate} for crabs.','base','Sand is one common roof for crabs.')]),
]
build(W,'scripts/packBatch145.json')
