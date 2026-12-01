import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('respectively','each in order','בהתאמה','one for each thing named, in the same order',['rarely','together'],[
 ('The boys are ten and twelve {respectively}.','in that order','The boys are ten and twelve rarely.'),
 ('Red and blue are my first and second choices {respectively}.','in that order','Red and blue are my first and second choices together.'),
 ('She won gold and silver {respectively}.','in that order','She won gold and silver rarely.')]),
('versus','against','נגד','against, used for two sides in a game or fight',['with','beside'],[
 ('It was Brazil {versus} Spain in the final.','against','It was Brazil with Spain in the final.'),
 ('The match is Haifa {versus} Tel Aviv.','against','The match is Haifa beside Tel Aviv.'),
 ('Big {versus} small is the topic.','against','Big with small is the topic.')]),
('whichever','any one that','איזה שלא','any one of a group, no matter which',['neither','nothing'],[
 ('Take {whichever} book you like.','any','Take neither book you like.'),
 ('Choose {whichever} seat that is free.', 'any', 'Choose nothing seat is free.'),
 ('Use {whichever} door that is open.', 'any', 'Use neither door is open.')]),
('thereby','by doing that','בכך','as a result of what was just done',['rarely','never'],[
 ('He signed the form and {thereby} accepted the rules.', 'by doing so', 'He signed the form never accepting the rules.'),
 ('She saved money and {thereby} reduced her debt.', 'by doing so', 'She saved money rarely reducing her debt.'),
 ('They cut costs and {thereby} raised profit.', 'by doing so', 'They cut costs never raising profit.')]),
('whereby','by which','לפיו','by which, used to describe a system or rule',['beside','without'],[
 ('They made a deal {whereby} both sides gain.','by which','They made a deal beside both sides gain.'),
 ('There is a rule {whereby} children enter free.','by which','There is a rule without children enter free.'),
 ('This is a system {whereby} everyone votes.','by which','This is a system without everyone votes.')]),
('onwards','further ahead','הלאה','forward in space, or from a time and after',['backwards','never'],[
 ('She walked {onwards} into the night.','forward','She walked backwards into the night.'),
 ('From Monday {onwards} we start early.', 'on', 'From Monday never we start early.'),
 ('The team pushed {onwards} despite the rain.','forward','The team pushed backwards despite the rain.')]),
('incline','tilt','להטות','to lean or bend something at a slant',['straighten','lift'],[
 ('Please {incline} the screen a little.','tilt','Please straighten the screen a little.'),
 ('He will {incline} his head to listen.','tilt','He will lift his head to listen.'),
 ('Workers {incline} the ramp toward the door.','tilt','Workers lift the ramp toward the door.')]),
('solute','dissolved substance','מומס','a substance that is dissolved in a liquid',['solvent','gas'],[
 ('Salt is the {solute} in this mix.','dissolved matter','Salt is the gas in this mix.'),
 ('The {solute} spreads through the water.','dissolved matter','The gas spreads through the water.'),
 ('Sugar acts as one {solute} in tea.','dissolved matter','Sugar acts as one gas in tea.')]),
]
build(W,'scripts/packBatch152.json')
