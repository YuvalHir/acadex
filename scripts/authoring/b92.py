import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('consciousness','state of being awake and aware','תודעה','the state of being awake and aware of what is around you',['sleep','ignorance'],[
 ('The patient lost {consciousness} after the fall.','awareness','The patient lost sleep after the fall.'),
 ('She slowly regained {consciousness}.','awareness','She slowly regained sleep.'),
 ('Scientists study human {consciousness}.','awareness','Scientists study human ignorance.')]),
('constitution','basic law of a country','חוקה','the basic written laws that say how a country is governed',['tradition','election'],[
 ('The {constitution} protects free speech.','basic law','The tradition protects free speech.'),
 ('The country adopted a new {constitution}.','basic law','The country adopted a new election.'),
 ('Judges must follow the {constitution}.','basic law','Judges must follow the election.')]),
('consultation','meeting to get advice','התייעצות','a meeting to get advice or discuss something',['argument','vacation'],[
 ('The doctor held a short {consultation}.','meeting for advice','The doctor held a short argument.'),
 ('The plan was changed after wide {consultation}.','asking for advice','The plan was changed after wide argument.'),
 ('She booked a {consultation} with a lawyer.','meeting for advice','She booked a vacation with a lawyer.')]),
('continuity','unbroken connection over time','המשכיות','the state of continuing without a break',['interruption','change'],[
 ('The school values {continuity} in teaching.','steady connection','The school values interruption in teaching.'),
 ('The film has a problem with {continuity}.','steady connection','The film has a problem with interruption.'),
 ('There is {continuity} between the two eras.','unbroken link','There is change between the two eras.')]),
('correction','change that fixes a mistake','תיקון','a change that makes something right',['mistake','insult'],[
 ('The teacher made one {correction}.','fix','The teacher made one mistake.'),
 ('The newspaper printed a {correction}.','fix','The newspaper printed a mistake.'),
 ('Her {correction} improved the essay.','fix','Her insult improved the essay.')]),
('correlation','link between two things','מתאם','a connection in which two things change together',['difference','accident'],[
 ('The study found a strong {correlation}.','link','The study found a strong difference.'),
 ('There is a {correlation} between sleep and mood.','link','There is a difference between sleep and mood.'),
 ('The {correlation} was not proof of a cause.','link','The accident was not proof of a cause.')]),
('credibility','quality of being believable','אמינות','the quality of being trusted and believed',['doubt','fame'],[
 ('The lie damaged his {credibility}.','trustworthiness','The lie damaged his doubt.'),
 ('The witness lost her {credibility}.','trustworthiness','The witness lost her fame.'),
 ('The study has high {credibility}.','trustworthiness','The study has high doubt.')]),
('critique','careful written judgment','ביקורת','a detailed written judgment of the good and bad points of something',['praise','summary'],[
 ('She wrote a sharp {critique} of the book.','careful judgment','She wrote a sharp praise of the book.'),
 ('The teacher gave a fair {critique}.','careful judgment','The teacher gave a fair summary.'),
 ('His {critique} of the policy was detailed.','careful judgment','His summary of the policy was detailed.')]),
('deficiency','shortage of something needed','חוסר','a lack of something that is needed',['surplus','excess'],[
 ('Iron {deficiency} can cause tiredness.','shortage','Iron surplus can cause tiredness.'),
 ('The test found a vitamin {deficiency}.','shortage','The test found a vitamin surplus.'),
 ('The report listed one major {deficiency}.','shortage','The report listed one major excess.')]),
('destination','place where someone is going','יעד','the place to which someone or something is going',['origin','route'],[
 ('We reached our {destination} at noon.','place we were going','We reached our origin at noon.'),
 ('Paris is a popular tourist {destination}.','place to visit','Paris is a popular tourist origin.'),
 ('The train arrived at its final {destination}.','end point','The train arrived at its final origin.')]),
('detection','finding something hidden','איתור','the act of finding or noticing something hidden',['loss','creation'],[
 ('Early {detection} saves lives.','finding','Early loss saves lives.'),
 ('The alarm helps with fire {detection}.','finding','The alarm helps with fire creation.'),
 ('The {detection} of the signal surprised them.','finding','The creation of the signal surprised them.')]),
('diagnosis','identifying an illness','אבחון','the identification of an illness by examining the signs',['cure','symptom'],[
 ('The doctor gave a clear {diagnosis}.','identification of the illness','The doctor gave a clear cure.'),
 ('Early {diagnosis} improves recovery.','identification of the illness','Early cure improves recovery.'),
 ('Her {diagnosis} came as a shock.','identification of her illness','Her cure came as a shock.')]),
]
build(W,'scripts/packBatch92.json')
