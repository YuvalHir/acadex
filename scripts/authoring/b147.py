import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('constitute','make up','להוות','to be or form the parts of something',['divide','leave'],[
 ('Women {constitute} half of the class.','make up','Women divide half of the class.'),
 ('Ten players {constitute} a team.','form','Ten players leave a team.'),
 ('Salt and water {constitute} the mixture.','make up','Salt and water leave the mixture.')]),
('correspond','match or write','להתכתב','to match something, or to write letters to someone',['differ','argue'],[
 ('The two lists should {correspond}.','match','The two lists should differ.'),
 ('Her story does not {correspond} with the facts.','match','Her story does not argue with the facts.'),
 ('They {correspond} by letter every month.','write','They argue by letter every month.')]),
('reckon','think','לחשוב','to think or guess that something is true',['doubt','know'],[
 ('I {reckon} it will rain tonight.','think','I doubt it will rain tonight.'),
 ('She does not {reckon} he is lying.','think','She does not know he is lying.'),
 ('What do you {reckon} we should do?','think','What do you doubt we should do?')]),
('insure','protect with a policy','לבטח','to pay money so that you get paid back if something is lost',['lose','sell'],[
 ('We must {insure} the car before the trip.','cover','We must lose the car before the trip.'),
 ('She will {insure} her house against fire.','cover','She will sell her house against fire.'),
 ('Can you {insure} this ring for me?','cover','Can you sell this ring for me?')]),
('exhaust','tire out','לתשש','to make someone very tired, or to use up all of something',['refresh','save'],[
 ('The long walk will {exhaust} the children.','tire out','The long walk will refresh the children.'),
 ('Do not {exhaust} your savings on a car.','use up','Do not save your savings on a car.'),
 ('The hard work can {exhaust} anyone.','tire out','The hard work can refresh anyone.')]),
('underlie','be the base of','לשמש בסיס','to be the hidden reason or base of something',['cover','hide'],[
 ('Fear may {underlie} his anger.','be behind','Fear may cover his anger.'),
 ('Simple rules {underlie} the whole game.','support','Simple rules hide the whole game.'),
 ('What could {underlie} her sudden change?','be behind','What could cover her sudden change?')]),
('rid','free from','לפטור','to free yourself of something you do not want',['keep','gain'],[
 ('We must {rid} the house of mice.','free','We must keep the house of mice.'),
 ('She wants to {rid} her life of stress.','free','She wants to gain her life of stress.'),
 ('Soap can {rid} your hands of germs.','clear','Soap can keep your hands of germs.')]),
('fold','bend over','לקפל','to bend something so that one part lies over another',['open','tear'],[
 ('Please {fold} the shirt in half.','bend','Please open the shirt in half.'),
 ('He will {fold} the paper twice.','bend','He will tear the paper twice.'),
 ('She likes to {fold} the clothes neatly.','bend','She likes to open the clothes neatly.')]),
]
build(W,'scripts/packBatch147.json')
