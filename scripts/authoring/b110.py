import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('randomize','mix up without a pattern','לערבב באקראי','to arrange things in no fixed order, so that any order is equally likely',['sort','repeat'],[
 ('The teacher will {randomize} the seating.','shuffle','The teacher will sort the seating.'),
 ('The app can {randomize} the order of the songs.','shuffle','The app can repeat the order of the songs.'),
 ('Scientists {randomize} the groups to be fair.','shuffle','Scientists sort the groups to be fair.')]),
('secrete','let out a liquid','להפריש','to produce and let out a liquid from a part of the body or a plant',['absorb','swallow'],[
 ('Glands {secrete} sweat to cool the body.','release','Glands absorb sweat to cool the body.'),
 ('The plant can {secrete} a sticky liquid.','release','The plant can swallow a sticky liquid.'),
 ('The stomach will {secrete} acid after a meal.','release','The stomach will absorb acid after a meal.')]),
('slash','cut with a quick stroke','לחתוך','to cut something with a quick, hard stroke, or to reduce something a lot',['mend','raise'],[
 ('The stores plan to {slash} prices this week.','cut','The stores plan to raise prices this week.'),
 ('Vandals tried to {slash} the tires.','cut','Vandals tried to mend the tires.'),
 ('The company will {slash} costs next year.','cut','The company will raise costs next year.')]),
('splice','join by weaving or cutting together','לחבר','to join two pieces together, such as ropes or film',['cut','tear'],[
 ('The sailor will {splice} the two ropes.','join','The sailor will tear the two ropes.'),
 ('Editors {splice} the best scenes into one film.','join','Editors cut the best scenes into one film.'),
 ('He learned to {splice} wires together.','join','He learned to tear wires together.')]),
('socialize','mix with other people','להתחבר חברתית','to spend time with other people in a friendly way',['hide','argue'],[
 ('Children need time to {socialize} after class.','mix with others','Children need time to hide after class.'),
 ('She likes to {socialize} at parties.','mingle','She likes to argue at parties.'),
 ('Dogs must {socialize} with other dogs when young.','mix with others','Dogs must argue with other dogs when young.')]),
('uplift','lift up in spirit','להרים','to make someone feel happier and more hopeful',['depress','lower'],[
 ('Music can {uplift} a tired crowd.','cheer up','Music can depress a tired crowd.'),
 ('Her kind words will {uplift} him.','cheer up','Her kind words will lower him.'),
 ('The good news helped {uplift} the whole town.','cheer up','The good news helped depress the whole town.')]),
('utterance','something said aloud','אמירה','a word or sentence that someone says aloud',['silence','writing'],[
 ('The baby\'s first {utterance} was "mama."','spoken word','The baby\'s first silence was "mama."'),
 ('Every {utterance} was recorded for the study.','spoken word','Every writing was recorded for the study.'),
 ('His last {utterance} was a joke.','remark','His last silence was a joke.')]),
('variance','amount of difference','שונות','the amount by which things differ from each other',['sameness','average'],[
 ('There is a large {variance} in test scores.','difference','There is a large sameness in test scores.'),
 ('The {variance} between the two reports is small.','difference','The sameness between the two reports is small.'),
 ('The study measured the {variance} in height.','difference','The study measured the average in height.')]),
('volition','free will','רצון חופשי','the power to choose and decide for yourself',['force','habit'],[
 ('She left of her own {volition}.','free will','She left of her own force.'),
 ('He acted by his own {volition}.','free will','He acted by his own habit.'),
 ('Lost {volition} is a sign of the illness.','free will','Lost force is a sign of the illness.')]),
('watershed','turning point','נקודת מפנה','an important moment that changes how things develop',['routine','ending'],[
 ('The law was a {watershed} for the country.','turning point','The law was a routine for the country.'),
 ('The year 1989 was a {watershed} in history.','turning point','The year 1989 was an ending in history.'),
 ('Her speech was a {watershed} in the campaign.','turning point','Her speech was a routine in the campaign.')]),
('thickness','distance through something','עובי','the distance between one side of something and the other',['length','weight'],[
 ('The {thickness} of the wall is one meter.','depth','The length of the wall is one meter.'),
 ('Measure the {thickness} of the ice.','depth','Measure the weight of the ice.'),
 ('The {thickness} of the book surprised me.','size','The weight of the book surprised me.')]),
('tract','large area of land','שטח','a large area of land, or a long system of body parts',['point','building'],[
 ('The farm covers a large {tract} of land.','stretch','The farm covers a large point of land.'),
 ('Food moves through the digestive {tract}.','system','Food moves through the digestive building.'),
 ('A vast {tract} of forest was burned.','stretch','A vast building of forest was burned.')]),
]
build(W,'scripts/packBatch110.json')
