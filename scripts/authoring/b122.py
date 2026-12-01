import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('fulfill','carry out','למלא','to do or complete what is needed or promised',['abandon','ignore'],[
 ('She worked hard to {fulfill} her dream.','achieve','She worked hard to abandon her dream.'),
 ('He will {fulfill} his promise to the children.','keep','He will ignore his promise to the children.'),
 ('The shop could not {fulfill} the order on time.','complete','The shop could not ignore the order on time.')]),
('dedicate','give your time to','להקדיש','to give your time and effort to something important',['waste','sell'],[
 ('She will {dedicate} her life to science.','devote','She will waste her life to science.'),
 ('The author chose to {dedicate} the book to his wife.','devote','The author chose to sell the book to his wife.'),
 ('Please {dedicate} an hour to practice.','devote','Please waste an hour to practice.')]),
('entertain','amuse','לבדר','to keep people interested and happy with fun things',['bore','scare'],[
 ('The clown will {entertain} the children.','amuse','The clown will bore the children.'),
 ('Magicians {entertain} large crowds.','amuse','Magicians bore large crowds.'),
 ('We tried to {entertain} our guests with music.','amuse','We tried to scare our guests with music.')]),
('govern','rule','לשלוט','to rule a country, city, or group',['obey','follow'],[
 ('The king will {govern} the country wisely.','rule','The king will follow the country wisely.'),
 ('Laws {govern} how we drive.','control','Laws obey how we drive.'),
 ('She hopes to {govern} the city one day.','lead','She hopes to obey the city one day.')]),
('excess','more than needed','עודף','an amount that is more than is needed',['shortage','clean'],[
 ('The {excess} of sugar made him sick.','surplus','The shortage of sugar made him sick.'),
 ('Remove the {excess} water from the pan.','extra','Remove the clean water from the pan.'),
 ('The {excess} was thrown away.','leftovers','The shortage was thrown away.')]),
('contest','competition','תחרות','a game or event where people try to win',['lesson','meal'],[
 ('She won the singing {contest}.','competition','She won the singing lesson.'),
 ('The {contest} begins at noon.','competition','The meal begins at noon.'),
 ('Twenty children entered the {contest}.','race','Twenty children entered the lesson.')]),
('concrete','hard building mix','בטון','a hard building material made from cement, sand, and water',['paper','water'],[
 ('The road is made of {concrete}.','cement','The road is made of paper.'),
 ('Workers poured the {concrete} for the new floor.','cement','Workers poured the water for the new floor.'),
 ('The wall is thick {concrete}.','cement','The wall is thick paper.')]),
('format','shape or layout','פורמט','the way something is arranged or set up',['content','title'],[
 ('Choose the file {format} before you save.','type','Choose the file title before you save.'),
 ('The magazine changed its {format}.','layout','The magazine changed its title.'),
 ('The quiz has a new {format} this year.','layout','The quiz has a new title this year.')]),
]
build(W,'scripts/packBatch122.json')
