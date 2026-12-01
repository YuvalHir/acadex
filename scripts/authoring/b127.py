import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('storage','keeping place','אחסון','the act of keeping things in a place until you need them',['waste','sale'],[
 ('We rent {storage} for the old furniture.','space','We rent sale for the old furniture.'),
 ('The garage has extra {storage}.','room','The garage has extra waste.'),
 ('Cloud {storage} keeps my photos safe.','space','Cloud waste keeps my photos safe.')]),
('lover','person you love','אוהב','a person who is in a romantic relationship with someone',['enemy','boss'],[
 ('She wrote a letter to her {lover}.','sweetheart','She wrote a letter to her enemy.'),
 ('He is a great {lover} of music.','fan','He is a great enemy of music.'),
 ('The {lover} sent her red roses.','sweetheart','The boss sent her red roses.')]),
('filter','cleaning screen','מסנן','a device that removes unwanted things from a liquid or gas',['pump','bottle'],[
 ('Put a {filter} in the coffee machine.','strainer','Put a pump in the coffee machine.'),
 ('The water {filter} needs changing.','cleaner','The water bottle needs changing.'),
 ('This {filter} removes dust from the air.','screen','This pump removes dust from the air.')]),
('hint','small clue','רמז','a small sign that helps you guess something',['answer','lie'],[
 ('Give me a {hint} about the surprise.','clue','Give me a lie about the surprise.'),
 ('She dropped a {hint} about her age.','clue','She dropped an answer about her age.'),
 ('There was a {hint} of sadness in his voice.','touch','There was a lie of sadness in his voice.')]),
('grammar','language rules','דקדוק','the rules for putting words together in a language',['spelling','accent'],[
 ('Her {grammar} is perfect.','use of words','Her accent is perfect.'),
 ('We studied English {grammar} today.','language rules','We studied English accent today.'),
 ('Bad {grammar} can confuse readers.','sentence rules','Bad accent can confuse readers.')]),
('logic','clear reasoning','היגיון','a way of thinking that uses clear and sensible steps',['luck','habit'],[
 ('There is no {logic} in your plan.','sense','There is no luck in your plan.'),
 ('Use {logic} to solve the puzzle.','reasoning','Use luck to solve the puzzle.'),
 ('His {logic} was easy to follow.','reasoning','His habit was easy to follow.')]),
('uncle','parent’s brother','דוד','the brother of your mother or father',['cousin','neighbor'],[
 ('My {uncle} lives in Canada.','father’s brother','My cousin lives in Canada.'),
 ('She called her {uncle} on Sunday.','mother’s brother','She called her neighbor on Sunday.'),
 ('Our {uncle} gave me a gift.','dad’s brother','Our cousin gave me a gift.')]),
('transportation','moving people','תחבורה','a system or way of moving people or goods',['storage','repair'],[
 ('Public {transportation} is cheap here.','travel system','Public storage is cheap here.'),
 ('We need {transportation} to the airport.','a way to travel','We need repair to the airport.'),
 ('The city improved its {transportation}.','travel system','The city improved its repair.')]),
]
build(W,'scripts/packBatch127.json')
