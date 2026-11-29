import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("muscle","body part that makes you move and gives you strength","שריר","a part of the body that tightens to make you move",["bone","skin"],[
 ("He pulled a {muscle} in his leg.","body part that makes you move","He pulled a bone in his leg."),
 ("Lifting weights makes the {muscle} strong.","body part that makes you move","Lifting weights makes the bone strong."),
 ("She felt a sharp pain in her {muscle}.","body part that makes you move","She felt a sharp pain in her bone.")]),
("wound","place where the skin is cut or hurt","פצע","an injury where the skin is cut or broken",["bruise","scar"],[
 ("The nurse cleaned the {wound}.","place where the skin is cut","The nurse cleaned the bruise."),
 ("He had a deep {wound} on his arm.","place where the skin is cut","He had a deep bruise on his arm."),
 ("The {wound} was bleeding.","place where the skin is cut","The bruise was bleeding.")]),
("trail","path through the countryside","שביל","a path through the countryside or forest",["highway","street"],[
 ("We followed the {trail} up the mountain.","path through the countryside","We followed the highway up the mountain."),
 ("The {trail} was muddy after the rain.","path through the countryside","The highway was muddy after the rain."),
 ("A narrow {trail} led to the lake.","path through the countryside","A narrow highway led to the lake.")]),
("pink","light red color","ורוד","a light red color",["black","green"],[
 ("She wore a {pink} dress.","light red","She wore a black dress."),
 ("The sky turned {pink} at sunset.","light red","The sky turned black at sunset."),
 ("Her cheeks are {pink} from the cold.","light red","Her cheeks are green from the cold.")]),
("chocolate","sweet brown food","שוקולד","a sweet brown food made from cocoa",["cheese","bread"],[
 ("I love {chocolate} cake.","sweet brown","I love cheese cake."),
 ("He gave her a box of {chocolate}.","sweet brown food","He gave her a box of cheese."),
 ("The ice cream is made with {chocolate}.","sweet brown food","The ice cream is made with cheese.")]),
("stamp","small paper label you stick on a letter","בול","a small piece of paper you stick on a letter to pay for the post",["ticket","coin"],[
 ("Put a {stamp} on the letter.","small paper label for the post","Put a ticket on the letter."),
 ("She showed me a rare {stamp}.","small paper label for the post","She showed me a rare ticket."),
 ("I need to buy a {stamp}.","small paper label for the post","I need to buy a ticket.")]),
("chest","upper front part of the body","חזה","the front part of the body between the neck and the stomach",["back","leg"],[
 ("He felt a pain in his {chest}.","upper front part of the body","He felt a pain in his leg."),
 ("The doctor listened to my {chest}.","upper front part of the body","The doctor listened to my leg."),
 ("She held the baby against her {chest}.","upper front part of the body","She held the baby against her leg.")]),
("curve","smooth bend in a line or road","עיקול","a smooth bend in a line or road",["corner","straight line"],[
 ("The car slowed down at the {curve}.","smooth bend in the road","The car slowed down at the corner."),
 ("There is a {curve} ahead.","smooth bend","There is a corner ahead."),
 ("She drew a long {curve} on the paper.","smooth bend","She drew a long corner on the paper.")]),
]
build(W,'scripts/packBatch45.json')
