import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("fiber","thin thread-like material","סיב","a thin thread-like material in cloth, plants and food",["stone","glass"],[
 ("Cotton is a natural {fiber}.","thin thread-like material","Cotton is a natural stone."),
 ("Vegetables are full of {fiber}.","thin thread-like material","Vegetables are full of glass."),
 ("The rope is made of strong {fiber}.","thin thread-like material","The rope is made of strong stone.")]),
("fraction","number that is a part of a whole","שבר","a number that shows a part of a whole, such as one half",["circle","symbol"],[
 ("One half is a {fraction}.","number that is a part of a whole","One half is a circle."),
 ("The teacher wrote a {fraction} on the board.","number that is a part of a whole","The teacher wrote a symbol on the board."),
 ("Write the answer as a {fraction}.","number that is a part of a whole","Write the answer as a circle.")]),
("fracture","break in a bone","שבר","a break or crack in a bone",["cut","rash"],[
 ("The X-ray showed a {fracture} in his arm.","break in a bone","The X-ray showed a cut in his arm."),
 ("She has a {fracture} in her leg.","break in a bone","She has a rash in her leg."),
 ("The {fracture} will heal in six weeks.","break in a bone","The rash will heal in six weeks.")]),
("fatigue","extreme tiredness","עייפות","a feeling of being extremely tired",["anger","fever"],[
 ("The driver was weak from {fatigue}.","extreme tiredness","The driver was weak from anger."),
 ("The doctor said the {fatigue} would pass.","extreme tiredness","The doctor said the fever would pass."),
 ("Long flights cause {fatigue}.","extreme tiredness","Long flights cause anger.")]),
("instinct","natural feeling about what to do","אינסטינקט","a natural feeling that tells you what to do without thinking",["lesson","rule"],[
 ("Trust your {instinct}.","natural feeling about what to do","Trust your rule."),
 ("She followed her {instinct}.","natural feeling about what to do","She followed her lesson."),
 ("My {instinct} told me to leave.","natural feeling about what to do","My rule told me to leave.")]),
("transplant","operation to replace a body part","השתלה","an operation in which a body part is replaced with a healthy one",["haircut","checkup"],[
 ("The patient is waiting for the {transplant}.","operation to replace a body part","The patient is waiting for the haircut."),
 ("She recovered after the {transplant}.","operation to replace a body part","She recovered after the checkup."),
 ("The surgeon performed the {transplant}.","operation to replace a body part","The surgeon performed the haircut.")]),
("punch","hard hit with the fist","אגרוף","a hard hit with a closed hand",["kiss","hug"],[
 ("He threw a {punch}.","hard hit with the fist","He threw a kiss."),
 ("The boxer took a {punch} to the face.","hard hit with the fist","The boxer took a hug to the face."),
 ("One {punch} knocked him down.","hard hit with the fist","One kiss knocked him down.")]),
("reactor","machine that makes nuclear energy","כור","a large machine that makes nuclear energy",["bicycle","oven"],[
 ("The {reactor} produces electricity.","machine that makes nuclear energy","The bicycle produces electricity."),
 ("Workers shut down the {reactor}.","machine that makes nuclear energy","Workers shut down the oven."),
 ("The {reactor} was built near the sea.","machine that makes nuclear energy","The bicycle was built near the sea.")]),
("ski","long narrow board for sliding on snow","סקי","one of two long narrow boards that you wear to slide on snow",["hat","glove"],[
 ("He broke his {ski} on a rock.","long narrow board for sliding on snow","He broke his hat on a rock."),
 ("The {ski} slid down the hill.","long narrow board for sliding on snow","The glove slid down the hill."),
 ("She waxed her {ski}.","long narrow board for sliding on snow","She waxed her hat.")]),
("poetry","writing in lines with rhythm","שירה","writing in short lines that often have rhythm and rhyme",["news","math"],[
 ("She reads {poetry} every night.","writing in lines with rhythm","She reads news every night."),
 ("He writes {poetry}.","writing in lines with rhythm","He writes math."),
 ("The class studied {poetry}.","writing in lines with rhythm","The class studied math.")]),
]
build(W,'scripts/packBatch65.json')
