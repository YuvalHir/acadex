import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('mediate','help settle a dispute','לתווך','to try to settle an argument between two sides',['start','ignore'],[
 ('A judge will {mediate} the dispute.','settle','A judge will start the dispute.'),
 ('The UN tried to {mediate} between the two countries.','settle things','The UN tried to ignore between the two countries.'),
 ('She was asked to {mediate} the quarrel.','settle','She was asked to ignore the quarrel.')]),
('longitudinal','over a long time','אורך טווח','happening or measured over a long period of time',['brief','sudden'],[
 ('They ran a {longitudinal} study of children.','long-term','They ran a brief study of children.'),
 ('The {longitudinal} data cover thirty years.','long-term','The sudden data cover thirty years.'),
 ('This is a {longitudinal} survey of health.','long-term','This is a brief survey of health.')]),
('notation','system of written symbols','סימון','a system of written signs used for music, math, or science',['speech','noise'],[
 ('She learned to read musical {notation}.','writing','She learned to read musical speech.'),
 ('The {notation} in the book is hard to follow.','writing','The noise in the book is hard to follow.'),
 ('Chemists use a special {notation} for molecules.','writing','Chemists use a special noise for molecules.')]),
('phosphate','plant food made from phosphorus','פוספט','a salt of phosphorus, used in fertilizers',['sugar','plastic'],[
 ('Farmers add {phosphate} to the soil.','plant food','Farmers add plastic to the soil.'),
 ('Too much {phosphate} pollutes the lake.','plant food','Too much sugar pollutes the lake.'),
 ('The factory makes {phosphate} for fertilizer.','plant food','The factory makes plastic for fertilizer.')]),
('potassium','a soft metal and mineral','אשלגן','a soft silver metal that the body needs as a mineral',['iron','sugar'],[
 ('Bananas are rich in {potassium}.','minerals','Bananas are rich in sugar.'),
 ('The body needs {potassium} for the muscles.','minerals','The body needs iron for the muscles.'),
 ('The doctor checked her {potassium} level.','mineral','The doctor checked her iron level.')]),
('transcribe','write out what was said','לתמלל','to write down in full what someone said or played',['read','erase'],[
 ('She will {transcribe} the interview.','write out','She will erase the interview.'),
 ('Please {transcribe} the lecture for me.','write out','Please erase the lecture for me.'),
 ('He had to {transcribe} the old letters.','copy out','He had to erase the old letters.')]),
('transcription','written copy of speech','תמלול','a written copy of something that was said or recorded',['recording','reply'],[
 ('The {transcription} of the speech is online.','written version','The recording of the speech is online.'),
 ('I checked the {transcription} for mistakes.','written copy','I checked the reply for mistakes.'),
 ('The court kept a {transcription} of the trial.','written record','The court kept a reply of the trial.')]),
('theorist','person who builds ideas to explain things','תיאורטיקן','someone who develops ideas to explain how something works',['builder','farmer'],[
 ('She is a leading {theorist} in physics.','thinker','She is a leading builder in physics.'),
 ('The {theorist} proposed a new model.','thinker','The farmer proposed a new model.'),
 ('He was a political {theorist} before he became a mayor.','thinker','He was a political farmer before he became a mayor.')]),
('undergraduate','student in a first degree','סטודנט לתואר ראשון','a university student who has not yet earned a degree',['professor','teacher'],[
 ('The {undergraduate} at the front asked a question.','student','The professor at the front asked a question.'),
 ('Every {undergraduate} must take a writing class.','student','Every teacher must take a writing class.'),
 ('The library is open to each {undergraduate}.','student','The library is open to each professor.')]),
('variant','different form','גרסה','a slightly different form or version of something',['copy','source'],[
 ('Scientists found a new {variant} of the virus.','version','Scientists found a new copy of the virus.'),
 ('This spelling is a {variant} of the word.','version','This spelling is a source of the word.'),
 ('The game has a {variant} for young children.','version','The game has a source for young children.')]),
('shuttle','vehicle that goes back and forth','מעבורת','a bus or plane that travels back and forth between two places',['taxi','train'],[
 ('The hotel runs a free {shuttle} to the airport.','bus','The hotel runs a free taxi to the airport.'),
 ('We took the {shuttle} between the two campuses.','bus','We took the taxi between the two campuses.'),
 ('The {shuttle} leaves every ten minutes.','bus','The taxi leaves every ten minutes.')]),
('minus','take away','פחות','with a number taken away from it',['plus','times'],[
 ('Ten {minus} four is six.','take away','Ten plus four is six.'),
 ('Seven {minus} two leaves five.','take away','Seven times two leaves five.'),
 ('Twenty {minus} five is fifteen.','take away','Twenty plus five is fifteen.')]),
]
build(W,'scripts/packBatch113.json')
