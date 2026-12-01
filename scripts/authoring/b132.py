import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('ownership','state of owning','בעלות','the fact of owning something',['rental','loss'],[
 ('The {ownership} of the land is unclear.','possession','The loss of the land is unclear.'),
 ('Home {ownership} is rising in the city.','possession','Home rental is rising in the city.'),
 ('She took {ownership} of the shop last year.','possession','She took loss of the shop last year.')]),
('attendance','being present','נוכחות','the fact of being present at a place or event',['absence','delay'],[
 ('Her {attendance} at school is perfect.','presence','Her absence at school is perfect.'),
 ('The teacher takes {attendance} every morning.','roll call','The teacher takes delay every morning.'),
 ('Church {attendance} has dropped this year.','crowd size','Church absence has dropped this year.')]),
('qualification','proof of skill','הסמכה','a degree or exam result that shows you can do a job',['mistake','hobby'],[
 ('She has a teaching {qualification}.','diploma','She has a teaching hobby.'),
 ('You need a {qualification} to apply.','diploma','You need a mistake to apply.'),
 ('His main {qualification} is ten years of work.','skill','His main mistake is ten years of work.')]),
('registration','signing up','הרשמה','the act of putting a name on an official list',['removal','refusal'],[
 ('Online {registration} closes on Friday.','sign-up','Online removal closes on Friday.'),
 ('The car {registration} costs fifty dollars.','license','The car refusal costs fifty dollars.'),
 ('Early {registration} for the course is free.','sign-up','Early refusal for the course is free.')]),
('attachment','thing joined to','קובץ מצורף','a thing that is joined to something else, or a strong feeling of love',['gap','removal'],[
 ('I opened the {attachment} in your email.','added file','I opened the gap in your email.'),
 ('The vacuum has a long {attachment}.','add-on','The vacuum has a long gap.'),
 ('She felt a strong {attachment} to her home.','bond','She felt a strong removal to her home.')]),
('holder','one who has','מחזיק','a person or thing that has or holds something',['maker','seller'],[
 ('She is the {holder} of the world record.','owner','She is the maker of the world record.'),
 ('He put the pen in its {holder}.','stand','He put the pen in its seller.'),
 ('Every ticket {holder} may enter.','owner','Every ticket seller may enter.')]),
('listener','one who hears','מאזין','a person who listens to something',['speaker','singer'],[
 ('She is a good {listener}.','audience member','She is a good speaker.'),
 ('Each radio {listener} can call in.','audience member','Each radio singer can call in.'),
 ('The {listener} waited for the music to start.','audience member','The singer waited for the music to start.')]),
('module','separate unit','מודול','a separate part that forms one unit of a bigger system',['whole','copy'],[
 ('The first {module} of the course is easy.','unit','The first copy of the course is easy.'),
 ('The space {module} landed on the moon.','unit','The space whole landed on the moon.'),
 ('Each {module} has its own test.','unit','Each whole has its own test.')]),
]
build(W,'scripts/packBatch132.json')
