import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('capitalism','system of private business','קפיטליזם','an economic system where private owners run businesses for profit',['communism','feudalism'],[
 ('Under {capitalism}, firms compete for customers.','free markets','Under communism, firms compete for customers.'),
 ('Critics blame {capitalism} for the gap between rich and poor.','free markets','Critics blame feudalism for the gap between rich and poor.'),
 ('He studies the history of {capitalism}.','free markets','He studies the history of communism.')]),
('carrier','one that carries something','נושא','a person, company, or thing that carries or delivers something',['receiver','buyer'],[
 ('The {carrier} delivered the parcel on time.','delivery firm','The receiver delivered the parcel on time.'),
 ('Mosquitoes are a {carrier} of malaria.','spreader','Mosquitoes are a buyer of malaria.'),
 ('She chose a low-cost {carrier} for the flight.','airline','She chose a low-cost buyer for the flight.')]),
('censor','block or cut out parts','לצנזר','to remove or ban parts of a book, film, or news that are thought to be harmful',['publish','praise'],[
 ('Some governments {censor} the news.','block','Some governments publish the news.'),
 ('The editor chose to {censor} the scene.','cut out','The editor chose to praise the scene.'),
 ('Schools may {censor} certain books.','ban','Schools may praise certain books.')]),
('characterization','way a person is shown','אפיון','the way a writer or actor shows what a person is like',['plot','setting'],[
 ('The novel is known for its rich {characterization}.','portrayal of people','The novel is known for its rich plot.'),
 ('Her {characterization} of him was unfair.','portrayal','Her setting of him was unfair.'),
 ('The {characterization} of the villain is weak.','portrayal','The setting of the villain is weak.')]),
('chemotherapy','drug treatment for cancer','כימותרפיה','the use of strong drugs to treat cancer',['surgery','exercise'],[
 ('She started {chemotherapy} in May.','cancer drugs','She started surgery in May.'),
 ('The {chemotherapy} made him very tired.','cancer drugs','The surgery made him very tired.'),
 ('The doctors recommended {chemotherapy}.','cancer drugs','The doctors recommended exercise.')]),
('chloride','salt compound','כלוריד','a compound of chlorine and another element, such as table salt',['sugar','carbon'],[
 ('Table salt is sodium {chloride}.','salt','Table salt is sodium sugar.'),
 ('The pool water has too much {chloride}.','salt','The pool water has too much sugar.'),
 ('Calcium {chloride} is used to melt ice.','salt','Calcium carbon is used to melt ice.')]),
('click','press with a quick tap','ללחוץ','to press a button on a mouse or screen with a quick tap',['ignore','break'],[
 ('Please {click} the green button.','press','Please ignore the green button.'),
 ('Just {click} on the link below.','press','Just break on the link below.'),
 ('You can {click} here to start.','tap','You can ignore here to start.')]),
('coefficient','number that multiplies','מקדם','a number placed before a variable that multiplies it',['divider','answer'],[
 ('The {coefficient} of x in this equation is three.','multiplier','The answer of x in this equation is three.'),
 ('Find the {coefficient} for each term.','multiplier','Find the answer for each term.'),
 ('The {coefficient} of friction is low on ice.','measure','The answer of friction is low on ice.')]),
('communicative','good at sharing thoughts','תקשורתי','willing and able to share thoughts and feelings',['silent','rude'],[
 ('She is a very {communicative} child.','talkative','She is a very silent child.'),
 ('The team is open and {communicative}.','talkative','The team is open and silent.'),
 ('He was not very {communicative} at dinner.','talkative','He was not very silent at dinner.')]),
('communist','of shared ownership by the state','קומוניסטי','relating to a system where the state owns property and industry',['democratic','royal'],[
 ('He joined the {communist} party as a young man.','state-run','He joined the democratic party as a young man.'),
 ('The {communist} government controlled industry.','state-run','The royal government controlled industry.'),
 ('She grew up in a {communist} country.','state-run','She grew up in a royal country.')]),
('calculus','math of change','חשבון אינפיניטסימלי','a branch of math that studies how things change',['poetry','biology'],[
 ('He studies {calculus} at university.','advanced math','He studies poetry at university.'),
 ('Newton helped invent {calculus}.','advanced math','Newton helped invent poetry.'),
 ('Engineers use {calculus} every day.','advanced math','Engineers use biology every day.')]),
('bang','loud sudden noise','פיצוץ','a sudden loud noise, like a gunshot or a slammed door',['whisper','hum'],[
 ('The door closed with a loud {bang}.','crash','The door closed with a loud whisper.'),
 ('We heard a {bang} outside.','crash','We heard a hum outside.'),
 ('The balloon burst with a {bang}.','pop','The balloon burst with a hum.')]),
]
build(W,'scripts/packBatch115.json')
