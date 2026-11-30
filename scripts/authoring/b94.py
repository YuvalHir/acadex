import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('complement','something that completes another thing','משלים','something that goes well with another thing and makes it complete',['rival','copy'],[
 ('Red wine is the perfect {complement} to the meal.','finishing touch','Red wine is the perfect rival to the meal.'),
 ('Her skills are a good {complement} to his.','perfect match','Her skills are a good rival to his.'),
 ('The scarf is a nice {complement} to the coat.','finishing touch','The scarf is a nice copy to the coat.')]),
('conception','forming of an idea or beginning of life','תפיסה','the forming of an idea in your mind, or the start of life',['death','memory'],[
 ('Her {conception} of justice is clear.','idea','Her death of justice is clear.'),
 ('The {conception} of the project took a year.','forming','The memory of the project took a year.'),
 ('His {conception} of success has changed.','idea','His memory of success has changed.')]),
('consonant','speech sound that is not a vowel','עיצור','a speech sound made by blocking air, such as b or t',['vowel','sentence'],[
 ('The letter B is a {consonant}.','speech sound that is not a vowel','The letter B is a vowel.'),
 ('Each word begins with a {consonant}.','sound that is not a vowel','Each word begins with a sentence.'),
 ('The child could not say the {consonant}.','sound that is not a vowel','The child could not say the sentence.')]),
('convergence','coming together at one point','התכנסות','the act of coming together from different directions',['separation','collapse'],[
 ('The {convergence} of the two rivers formed a lake.','coming together','The separation of the two rivers formed a lake.'),
 ('The {convergence} of technologies changed media.','coming together','The collapse of technologies changed media.'),
 ('We saw a {convergence} of ideas.','coming together','We saw a separation of ideas.')]),
('disability','physical or mental condition that limits activity','מוגבלות','a condition that limits what a person can do',['talent','illness'],[
 ('He lives with a {disability}.','lasting condition','He lives with a talent.'),
 ('The law protects people with a {disability}.','lasting condition','The law protects people with a talent.'),
 ('Her {disability} did not stop her from working.','lasting condition','Her talent did not stop her from working.')]),
('discourse','long formal talk or writing','שיח','serious spoken or written discussion of a subject',['silence','joke'],[
 ('Public {discourse} has become angry.','serious discussion','Public silence has become angry.'),
 ('The professor wrote a long {discourse} on ethics.','serious talk','The professor wrote a long joke on ethics.'),
 ('Political {discourse} shapes opinion.','serious discussion','Political silence shapes opinion.')]),
('disturbance','something that interrupts calm','הפרעה','something that interrupts the normal calm of a situation',['calm','celebration'],[
 ('The police were called to a {disturbance}.','noisy interruption','The police were called to a calm.'),
 ('The {disturbance} woke the whole street.','noisy interruption','The celebration woke the whole street.'),
 ('There was a small {disturbance} outside.','interruption','There was a small celebration outside.')]),
('domain','area of activity or knowledge','תחום','a particular area of knowledge or activity',['rule','tool'],[
 ('Law is her {domain}.','field','Law is her rule.'),
 ('This question is outside my {domain}.','field','This question is outside my tool.'),
 ('The Internet is now a public {domain}.','area','The Internet is now a public tool.')]),
('duration','length of time','משך','the length of time that something lasts',['start','result'],[
 ('The {duration} of the film is two hours.','length of time','The start of the film is two hours.'),
 ('Check the {duration} of the course.','length of time','Check the result of the course.'),
 ('The pain was short in {duration}.','length of time','The pain was short in result.')]),
('ecology','study of living things and their environment','אקולוגיה','the study of how living things relate to their surroundings',['economics','astronomy'],[
 ('She studies marine {ecology}.','science of nature systems','She studies marine economics.'),
 ('Basic {ecology} shows how species depend on each other.','science of nature systems','Basic economics shows how species depend on each other.'),
 ('His degree is in {ecology}.','science of nature systems','His degree is in astronomy.')]),
('economist','expert on money and trade','כלכלן','an expert who studies how money, trade and industry work',['doctor','farmer'],[
 ('The {economist} predicted slower growth.','expert on money','The doctor predicted slower growth.'),
 ('A famous {economist} gave the lecture.','expert on money','A famous doctor gave the lecture.'),
 ('The {economist} studied inflation.','expert on money','The farmer studied inflation.')]),
('elite','most powerful or best group','אליטה','the best or most powerful people in a group',['majority','beginners'],[
 ('The country is ruled by a small {elite}.','powerful group','The country is ruled by a small majority.'),
 ('The {elite} controls most of the wealth.','powerful group','The majority controls most of the wealth.'),
 ('Only the {elite} can join this club.','top group','Only the beginners can join this club.')]),
]
build(W,'scripts/packBatch94.json')
