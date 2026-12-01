import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('pregnant','expecting a baby','בהריון','having a baby growing inside the body',['sleepy','tall'],[
 ('She is six months {pregnant}.','expecting','She is six months tall.'),
 ('The {pregnant} woman sat down.','expecting','The tall woman sat down.'),
 ('My sister is {pregnant} again.','expecting','My sister is sleepy again.')]),
('pregnancy','time of expecting','היריון','the time when a baby is growing inside a woman',['birth','illness'],[
 ('Her {pregnancy} was easy.','time expecting','Her illness was easy.'),
 ('She felt tired during her {pregnancy}.','time expecting','She felt tired during her birth.'),
 ('The doctor checks every {pregnancy} closely.','time of carrying a baby','The doctor checks every illness closely.')]),
('boom','sudden growth','בום','a sudden rise in business or activity, or a loud deep sound',['crash','whisper'],[
 ('The city had a building {boom}.','rush','The city had a building crash.'),
 ('We heard a loud {boom} outside.','bang','We heard a loud whisper outside.'),
 ('The tourist {boom} helped the hotels.','rush','The tourist crash helped the hotels.')]),
('twist','turn sharply','לסובב','to turn or bend something by rotating it',['straighten','drop'],[
 ('Please {twist} the lid off the jar.','turn','Please straighten the lid off the jar.'),
 ('Do not {twist} your ankle.','turn','Do not drop your ankle.'),
 ('He will {twist} the wire into a ring.','bend','He will drop the wire into a ring.')]),
('embrace','hold in your arms','לחבק','to hold someone close in your arms',['push','ignore'],[
 ('They {embrace} when they meet.','hug','They push when they meet.'),
 ('She ran to {embrace} her brother.','hug','She ran to ignore her brother.'),
 ('Parents {embrace} their children at the gate.','hug','Parents ignore their children at the gate.')]),
('resign','leave a job','להתפטר','to officially say that you are leaving your job',['hire','promote'],[
 ('The manager will {resign} on Friday.','quit','The manager will hire on Friday.'),
 ('He chose to {resign} after the mistake.','quit','He chose to promote after the mistake.'),
 ('Two workers may {resign} this month.','quit','Two workers may hire this month.')]),
('compose','write music','להלחין','to write a piece of music or a letter',['erase','sing'],[
 ('He likes to {compose} songs at night.','write','He likes to erase songs at night.'),
 ('She will {compose} a letter to the mayor.','write','She will erase a letter to the mayor.'),
 ('Mozart began to {compose} at age five.','write music','Mozart began to sing at age five.')]),
('dominate','control','לשלוט','to have the most power or control over others',['follow','share'],[
 ('One company will {dominate} the market.','control','One company will follow the market.'),
 ('Tall players {dominate} the game.','rule','Tall players share the game.'),
 ('He tries to {dominate} every talk.','rule','He tries to share every talk.')]),
]
build(W,'scripts/packBatch134.json')
