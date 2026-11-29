import sys;sys.path.insert(0,'/tmp')
from mk2 import build
W=[
("guitar","musical instrument with strings that you play with your fingers","גיטרה","an instrument with strings that you play with your fingers",["drum","trumpet"],[
 ("He plays the {guitar} in a band.","musical instrument with strings that you play with your fingers","He plays the trumpet in a band."),
 ("She bought a new {guitar}.","musical instrument with strings that you play with your fingers","She bought a new trumpet."),
 ("One string on the {guitar} broke.","musical instrument with strings that you play with your fingers","One string on the drum broke.")]),
("piano","large musical instrument with black and white keys","פסנתר","a large instrument with black and white keys",["violin","flute"],[
 ("She plays the {piano} every evening.","large musical instrument with black and white keys","She plays the flute every evening."),
 ("The {piano} is in the living room.","large musical instrument with black and white keys","The violin is in the living room."),
 ("He sat down at the {piano}.","large musical instrument with black and white keys","He sat down at the violin.")]),
("potato","round vegetable that grows under the ground","תפוח אדמה","a round vegetable that grows under the ground",["tomato","carrot"],[
 ("She peeled the {potato}.","round vegetable that grows under the ground","She peeled the tomato."),
 ("He dropped the {potato}.","round vegetable that grows under the ground","He dropped the tomato."),
 ("I cut the {potato} in half.","round vegetable that grows under the ground","I cut the tomato in half.")]),
("flag","piece of cloth that stands for a country","דגל","a piece of cloth with colors that stands for a country",["map","coin"],[
 ("The {flag} was waving in the wind.","piece of cloth that stands for a country","The map was waving in the wind."),
 ("Each country has its own {flag}.","piece of cloth that stands for a country","Each country has its own map."),
 ("They raised the {flag} at the school.","piece of cloth that stands for a country","They raised the map at the school.")]),
("fence","wall of wood or wire around a yard","גדר","a wall of wood or wire around a garden or field",["gate","roof"],[
 ("The dog jumped over the {fence}.","wall of wood or wire around a yard","The dog jumped over the roof."),
 ("They painted the {fence} white.","wall of wood or wire around a yard","They painted the roof white."),
 ("There is a {fence} behind the house.","wall of wood or wire around a yard","There is a roof behind the house.")]),
("harbor","place where ships stay near the land","נמל","a safe place by the coast where ships stay",["desert","forest"],[
 ("The ships stayed in the {harbor} all night.","place where ships stay near the land","The ships stayed in the forest all night."),
 ("We walked along the {harbor}.","place where ships stay near the land","We walked along the forest."),
 ("A small boat entered the {harbor}.","place where ships stay near the land","A small boat entered the desert.")]),
("jail","place where criminals are kept","כלא","a place where people who broke the law are kept",["school","hospital"],[
 ("The thief was sent to the {jail}.","place where criminals are kept","The thief was sent to the school."),
 ("He spent a year in the {jail}.","place where criminals are kept","He spent a year in the school."),
 ("The man escaped from the {jail}.","place where criminals are kept","The man escaped from the school.")]),
("leather","skin of an animal used to make things","עור","the skin of an animal, used to make shoes and bags",["cotton","wool"],[
 ("These shoes are made of {leather}.","skin of an animal used to make things","These shoes are made of cotton."),
 ("Her bag is made of {leather}.","skin of an animal used to make things","Her bag is made of cotton."),
 ("The sofa is covered in soft {leather}.","skin of an animal used to make things","The sofa is covered in soft cotton.")]),
("curtain","cloth that covers a window","וילון","a piece of cloth that hangs over a window",["carpet","pillow"],[
 ("Please close the {curtain}.","cloth that covers a window","Please close the carpet."),
 ("The {curtain} blocked the sunlight.","cloth that covers a window","The pillow blocked the sunlight."),
 ("She hung a new {curtain} in the bedroom.","cloth that covers a window","She hung a new carpet in the bedroom.")]),
("stair","step that you walk up inside a building","מדרגה","one step in a set of steps inside a building",["elevator","ladder"],[
 ("She sat on the bottom {stair}.","step that you walk up inside a building","She sat on the bottom ladder."),
 ("He tripped on a {stair}.","step that you walk up inside a building","He tripped on a ladder."),
 ("The top {stair} was broken.","step that you walk up inside a building","The top ladder was broken.")]),
("tongue","soft part inside your mouth","לשון","the soft part inside your mouth that helps you taste",["tooth","nose"],[
 ("The doctor looked at my {tongue}.","soft part inside my mouth","The doctor looked at my nose."),
 ("I burned my {tongue} on the hot soup.","soft part inside my mouth","I burned my nose on the hot soup."),
 ("The baby stuck out his {tongue}.","soft part inside his mouth","The baby stuck out his nose.")]),
("gentle","soft and kind","עדין","soft and kind, not rough",["rough","harsh"],[
 ("The nurse was very {gentle}.","soft and kind","The nurse was very rough."),
 ("He is {gentle} with the baby.","soft and kind","He is rough with the baby."),
 ("My grandmother is a {gentle} woman.","soft and kind","My grandmother is a rough woman.")]),
("tender","soft and easy to cut or chew","רך","soft and easy to cut or chew",["tough","hard"],[
 ("The meat was very {tender}.","soft and easy to chew","The meat was very tough."),
 ("The chicken is {tender} after cooking.","soft and easy to chew","The chicken is tough after cooking."),
 ("Cook it until it feels {tender}.","soft and easy to chew","Cook it until it feels hard.")]),

]
build(W,'scripts/packBatch37.json')
