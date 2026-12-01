import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('everyday','ordinary','יומיומי','used or seen on most days, not special',['special','rare'],[
 ('She wore her {everyday} clothes.','ordinary','She wore her special clothes.'),
 ('Phones are part of {everyday} life.','ordinary','Phones are part of rare life.'),
 ('He uses {everyday} words in his speech.','plain','He uses rare words in his speech.')]),
('sake','benefit','למען','the good or benefit of someone or something',['harm','loss'],[
 ('She stayed for the {sake} of the children.','good','She stayed for the harm of the children.'),
 ('He lied for the {sake} of peace.','good','He lied for the loss of peace.'),
 ('Do it for my {sake}.','good','Do it for my harm.')]),
('sanction','penalty','סנקציה','a penalty given to a country or person that breaks a rule',['reward','gift'],[
 ('The country faced a harsh {sanction}.','penalty','The country faced a harsh reward.'),
 ('Each {sanction} hurt the economy.','penalty','Each gift hurt the economy.'),
 ('The league announced one {sanction} for the club.','penalty','The league announced one reward for the club.')]),
('found','set up','להקים','to start an organization or a town',['close','end'],[
 ('They plan to {found} a school.','set up','They plan to close a school.'),
 ('She wants to {found} a company.','set up','She wants to end a company.'),
 ('Settlers will {found} a village here.','set up','Settlers will close a village here.')]),
('amongst','in the middle of','בין','in the middle of or surrounded by',['outside','far from'],[
 ('She sat {amongst} the children.','in the middle of','She sat outside the children.'),
 ('The house is hidden {amongst} the trees.','in the middle of','The house is hidden far from the trees.'),
 ('He walked {amongst} the crowd.','in the middle of','He walked outside the crowd.')]),
('circa','around','בערך','about, used before a date or number',['exactly','after'],[
 ('The vase was made {circa} 1900.','around','The vase was made exactly 1900.'),
 ('The tower was built {circa} 1250.','around','The tower was built after 1250.'),
 ('The coin is from {circa} 300 BC.','around','The coin is from exactly 300 BC.')]),
('sometime','at some point','מתישהו','at a time that is not known or not fixed',['never','daily'],[
 ('Call me {sometime} next week.','at some point','Call me never next week.'),
 ('We should meet {sometime} soon.','at some point','We should meet daily soon.'),
 ('He left {sometime} in the night.','at some point','He left never in the night.')]),
('whoever','any person who','מי ש','any person who, no matter who',['nobody','someone'],[
 ('Give the ticket to {whoever} wants it.','anyone who','Give the ticket to someone wants it.'),
 ('The prize goes to {whoever} finishes first.','anyone who','The prize goes to nobody finishes first.'),
 ('She will help {whoever} needs her.','anyone who','She will help someone needs her.')]),
]
build(W,'scripts/packBatch151.json')
