import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('regression','return to an earlier worse state','נסיגה','a return to an earlier, worse or less developed state',['progress','recovery'],[
 ('The child showed {regression} after the move.','step backward','The child showed progress after the move.'),
 ('Economists fear a {regression} in growth.','step backward','Economists fear a progress in growth.'),
 ('The patient suffered a sudden {regression}.','step backward','The patient suffered a sudden recovery.')]),
('reproduction','making a copy or having offspring','רבייה','the act of copying something, or of producing young',['destruction','original'],[
 ('The painting is a fine {reproduction}.','copy','The painting is a fine destruction.'),
 ('Plant {reproduction} depends on bees.','making young','Plant destruction depends on bees.'),
 ('The {reproduction} of the file failed.','copying','The destruction of the file failed.')]),
('residue','small amount left behind','שארית','a small amount of something that remains after the rest has gone',['source','whole'],[
 ('The cup had a sticky {residue}.','leftover','The cup had a sticky source.'),
 ('Wash off any chemical {residue}.','leftover','Wash off any chemical source.'),
 ('Scientists tested the {residue} in the pan.','leftover','Scientists tested the whole in the pan.')]),
('resistant','able to withstand','עמיד','not harmed or changed by something',['weak','open'],[
 ('The coating keeps steel {resistant} against rust.','protected','The coating keeps steel weak against rust.'),
 ('Some bacteria are {resistant} against drugs.','protected','Some bacteria are open against drugs.'),
 ('The old man was {resistant} and refused to change.','stubborn','The old man was open and refused to change.')]),
('rhetoric','skill of persuasive speaking','רטוריקה','the art of speaking or writing in a way that persuades',['silence','facts'],[
 ('The speech was full of angry {rhetoric}.','persuasive speech','The speech was full of angry silence.'),
 ('He studied {rhetoric} at college.','art of persuasive speech','He studied silence at college.'),
 ('Political {rhetoric} can hide the truth.','persuasive speech','Political silence can hide the truth.')]),
('rotation','turning around a center','סיבוב','the movement of turning around a central point',['pause','drift'],[
 ('The {rotation} of the Earth causes day and night.','turning','The pause of the Earth causes day and night.'),
 ('Farmers use crop {rotation} to protect the soil.','changing in turn','Farmers use crop pause to protect the soil.'),
 ('The wheel completes one full {rotation} per minute.','turn','The wheel completes one full drift per minute.')]),
('sensation','physical feeling','תחושה','a physical feeling that you get through your body',['numbness','thought'],[
 ('She felt a burning {sensation} in her hand.','physical feeling','She felt a burning numbness in her hand.'),
 ('The cold water gave a pleasant {sensation}.','physical feeling','The cold water gave a pleasant thought.'),
 ('The strange {sensation} faded quickly.','physical feeling','The strange numbness faded quickly.')]),
('sensitivity','ability to feel or react easily','רגישות','the quality of reacting strongly or being easily affected',['toughness','ignorance'],[
 ('She handled the matter with great {sensitivity}.','care for feelings','She handled the matter with great toughness.'),
 ('His skin shows high {sensitivity} to light.','easy reaction','His skin shows high toughness to light.'),
 ('The device has strong {sensitivity}.','easy reaction','The device has strong ignorance.')]),
('separation','being apart','פרידה','the state of being divided or kept apart',['union','closeness'],[
 ('Their {separation} lasted two years.','being apart','Their union lasted two years.'),
 ('The law requires the {separation} of church and state.','keeping apart','The law requires the union of church and state.'),
 ('The child cried at the {separation} from her mother.','being apart','The child cried at the union from her mother.')]),
('similarity','being alike','דמיון','the state of being like something else',['difference','contrast'],[
 ('There is a strong {similarity} between the twins.','likeness','There is a strong difference between the twins.'),
 ('The test looks for {similarity} in the texts.','likeness','The test looks for contrast in the texts.'),
 ('The {similarity} between the two plans is clear.','likeness','The contrast between the two plans is clear.')]),
('simulation','copy of real events for practice','סימולציה','a computer or practice model that copies real events',['reality','accident'],[
 ('Pilots train in a flight {simulation}.','practice model','Pilots train in a flight reality.'),
 ('The {simulation} predicted the storm path.','computer model','The accident predicted the storm path.'),
 ('Scientists ran a {simulation} of the virus.','computer model','Scientists ran a reality of the virus.')]),
('slavery','owning people as property','עבדות','the system of owning people and forcing them to work',['freedom','citizenship'],[
 ('The country abolished {slavery}.','owning of people','The country abolished freedom.'),
 ('Centuries of {slavery} caused great suffering.','owning of people','Centuries of freedom caused great suffering.'),
 ('He wrote a book about {slavery}.','owning of people','He wrote a book about freedom.')]),
]
build(W,'scripts/packBatch104.json')
