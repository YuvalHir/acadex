import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('measurement','finding the size or amount of something','מדידה','the act of finding the size, length or amount of something',['estimate','calculation'],[
 ('Accurate {measurement} is essential.','checking of size','Accurate estimation is essential.'),
 ('The {measurement} took only a minute.','checking of the size','The calculation took only a minute.'),
 ('We repeated the {measurement} of the room.','checking of the size','We repeated the estimate of the room.')]),
('promotion','move to a higher position at work','קידום','a move to a job with a higher rank or more responsibility',['transfer','dismissal'],[
 ('She received a {promotion} at work.','move to a higher position','She received a transfer at work.'),
 ('His {promotion} came after years of hard work.','move to a higher position','His dismissal came after years of hard work.'),
 ('The {promotion} brought a higher salary.','move to a higher position','The transfer brought a higher salary.')]),
('passion','very strong interest or love','תשוקה','a very strong feeling of interest in or love for something',['dislike','curiosity'],[
 ('She has a {passion} for music.','deep love','She has a dislike for music.'),
 ('He spoke with {passion} about his work.','strong feeling','He spoke with curiosity about his work.'),
 ('Cooking is her greatest {passion}.','love','Cooking is her greatest dislike.')]),
('evaluation','careful judgment','הערכה','the process of judging the quality, value or success of something',['description','prediction'],[
 ('The {evaluation} of the program took a month.','careful judgment','The description of the program took a month.'),
 ('We need an honest {evaluation}.','assessment','We need an honest prediction.'),
 ('Her {evaluation} helped us improve.','careful judgment','Her description helped us improve.')]),
('announcement','public statement','הודעה','a statement that tells people about something',['rumor','question'],[
 ('The school made an {announcement}.','official statement','The school made a rumor.'),
 ('We heard the {announcement} on the radio.','public statement','We heard the question on the radio.'),
 ('Her {announcement} surprised everyone.','public statement','Her rumor surprised everyone.')]),
('compensation','payment for loss or harm','פיצוי','money paid to someone for injury, loss or damage',['salary','fine'],[
 ('He received {compensation} for his injury.','money for the harm he suffered','He received salary for his injury.'),
 ('The company paid {compensation} to the victims.','money for the harm caused','The company paid salary to the victims.'),
 ('She demanded fair {compensation}.','payment for her loss','She demanded fair fine.')]),
('profession','job requiring special training','מקצוע','a type of work that requires special training or education',['hobby','business'],[
 ('She chose teaching as her {profession}.','trained occupation','She chose teaching as her hobby.'),
 ('He is a lawyer by {profession}.','occupation','He is a lawyer by hobby.'),
 ('Medicine is a demanding {profession}.','job requiring special training','Medicine is a demanding business.')]),
('imagination','ability to form ideas or pictures in your mind','דמיון','the ability to form new ideas or mental pictures',['memory','knowledge'],[
 ('The story captured her {imagination}.','ability to picture things in her mind','The story captured her memory.'),
 ('Use your {imagination} to design a new toy.','ability to form new ideas','Use your memory to design a new toy.'),
 ('His {imagination} has no limits.','ability to form new ideas','His knowledge has no limits.')]),
('expenditure','spending','הוצאה','the act of spending money, or the amount spent',['income','saving'],[
 ('Government {expenditure} increased this year.','spending','Government income increased this year.'),
 ('We must reduce our {expenditure}.','spending','We must reduce our income.'),
 ('The report lists total {expenditure}.','spending','The report lists total saving.')]),
('mixture','combination','תערובת','a substance made by combining two or more different things',['layer','container'],[
 ('Stir the {mixture} until it is smooth.','combination of ingredients','Stir the container until it is smooth.'),
 ('The drink is a {mixture} of fruit juices.','combination','The drink is a layer of fruit juices.'),
 ('Pour the {mixture} into the pan.','combined ingredients','Pour the container into the pan.')]),
('scholar','person who studies a subject deeply','חוקר','a person with a lot of knowledge about a subject, gained through study',['student','teacher'],[
 ('The {scholar} studied ancient texts.','person with deep knowledge','The student studied ancient texts.'),
 ('She is a leading {scholar} of history.','expert','She is a leading teacher of history.'),
 ('A {scholar} gave a lecture on the poem.','person who studies a subject deeply','A student gave a lecture on the poem.')]),
('partnership','working relationship','שותפות','a relationship in which people or organizations work together',['competition','friendship'],[
 ('The two companies formed a {partnership}.','working relationship','The two companies formed a competition.'),
 ('Their {partnership} lasted twenty years.','working relationship','Their competition lasted twenty years.'),
 ('We work in {partnership} with local schools.','cooperation','We work in competition with local schools.')]),
]
build(W,'scripts/packBatch83.json')
