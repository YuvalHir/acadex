import sys;sys.path.insert(0,'/tmp')
from mk2 import build
W=[
("cow","large farm animal that gives milk","פרה","a large farm animal that gives milk",["horse","sheep"],[
 ("The farmer milked the {cow}.","large farm animal that gives milk","The farmer milked the horse."),
 ("A {cow} was standing in the field.","large farm animal that gives milk","A horse was standing in the field."),
 ("Milk comes from a {cow}.","large farm animal that gives milk","Milk comes from a horse.")]),
("pig","pink farm animal with a short curly tail","חזיר","a farm animal with a short curly tail and a flat nose",["goat","duck"],[
 ("The {pig} was rolling in the mud.","pink farm animal with a short curly tail","The goat was rolling in the mud."),
 ("The farmer feeds the {pig} twice a day.","pink farm animal with a short curly tail","The farmer feeds the goat twice a day."),
 ("We saw a {pig} at the farm.","pink farm animal with a short curly tail","We saw a goat at the farm.")]),
("sheep","farm animal with thick wool","כבשה","a farm animal with thick wool",["cow","goat"],[
 ("The shepherd counted every {sheep}.","farm animal with thick wool","The shepherd counted every goat."),
 ("We saw a {sheep} on the hill.","farm animal with thick wool","We saw a goat on the hill."),
 ("Wool comes from a {sheep}.","farm animal with thick wool","Wool comes from a goat.")]),
("rat","small animal with a long tail that looks like a big mouse","חולדה","a small animal with a long tail, like a big mouse",["rabbit","squirrel"],[
 ("A {rat} ran across the kitchen floor.","small animal with a long tail that looks like a big mouse","A rabbit ran across the kitchen floor."),
 ("The cat caught a {rat}.","small animal with a long tail that looks like a big mouse","The cat caught a rabbit."),
 ("They found a {rat} in the cellar.","small animal with a long tail that looks like a big mouse","They found a rabbit in the cellar.")]),
("moon","bright round thing in the sky at night","ירח","the bright round object that you see in the night sky",["sun","star"],[
 ("The {moon} was bright last night.","bright round thing in the sky at night","The sun was bright last night."),
 ("We looked at the {moon} through a telescope.","bright round thing in the sky at night","We looked at the sun through a telescope."),
 ("The {moon} goes around the Earth.","bright round thing in the sky at night","The sun goes around the Earth.")]),
("belt","strip of leather that you wear around your waist","חגורה","a strip of leather that you wear around your waist",["hat","scarf"],[
 ("He wore a black {belt}.","strip of leather that you wear around your waist","He wore a black scarf."),
 ("My pants are loose, so I need a {belt}.","strip of leather that you wear around your waist","My pants are loose, so I need a scarf."),
 ("She tightened her {belt}.","strip of leather that you wear around her waist","She tightened her scarf.")]),
("throat","tube at the back of your mouth","גרון","the tube at the back of your mouth that goes down to your stomach",["knee","elbow"],[
 ("I have a sore {throat}.","tube at the back of my mouth","I have a sore elbow."),
 ("The fish bone got stuck in his {throat}.","tube at the back of his mouth","The fish bone got stuck in his elbow."),
 ("The doctor looked in my {throat}.","tube at the back of my mouth","The doctor looked in my elbow.")]),
("stomach","part of your body where food goes","קיבה","the part inside your body where food goes after you eat",["lung","knee"],[
 ("My {stomach} hurts.","part inside my body where food goes","My knee hurts."),
 ("Don't swim on a full {stomach}.","part inside your body where food goes","Don't swim on a full knee."),
 ("He felt sick in his {stomach}.","part inside his body where food goes","He felt sick in his lung.")]),
("shell","hard outside cover of a nut, egg or sea animal","קונכייה","the hard outside cover of an egg, a nut or a sea animal",["feather","wing"],[
 ("The snail hid inside its {shell}.","hard outside cover of a sea animal","The snail hid inside its feather."),
 ("She collected a {shell} on the beach.","hard outside cover of a sea animal","She collected a feather on the beach."),
 ("Crack the {shell} before you eat the nut.","hard outside cover of a nut","Crack the feather before you eat the nut.")]),
("pipe","long tube that carries water or gas","צינור","a long tube that carries water or gas",["wire","rope"],[
 ("The {pipe} under the sink is leaking.","long tube that carries water or gas","The wire under the sink is leaking."),
 ("A plumber fixed the broken {pipe}.","long tube that carries water or gas","A plumber fixed the broken wire."),
 ("Water flows through the {pipe}.","long tube that carries water or gas","Water flows through the rope.")]),
("fool","person who does silly things","שוטה","a person who does silly things",["genius","hero"],[
 ("He felt like a {fool}.","person who does silly things","He felt like a genius."),
 ("Don't be a {fool}.","person who does silly things","Don't be a genius."),
 ("Everyone thinks he is a {fool}.","person who does silly things","Everyone thinks he is a hero.")]),
("stranger","person you do not know","זר","a person you have never met before",["friend","neighbor"],[
 ("Never talk to a {stranger}.","person you do not know","Never talk to a friend."),
 ("A {stranger} knocked on the door.","person you do not know","A friend knocked on the door."),
 ("She spoke to a {stranger} on the bus.","person you do not know","She spoke to a friend on the bus.")]),
("athlete","person who is good at sports","ספורטאי","a person who is very good at sports",["scientist","singer"],[
 ("The {athlete} ran faster than everyone.","person who is good at sports","The singer ran faster than everyone."),
 ("She is a famous {athlete}.","person who is good at sports","She is a famous singer."),
 ("Every {athlete} trains six days a week.","person who is good at sports","Every singer trains six days a week.")]),
("mayor","person who leads a city","ראש עיר","the person who is elected to lead a city",["teacher","judge"],[
 ("The {mayor} opened the new park.","person who leads a city","The teacher opened the new park."),
 ("People voted for a new {mayor}.","person who leads a city","People voted for a new judge."),
 ("The {mayor} gave a speech in the square.","person who leads a city","The judge gave a speech in the square.")]),
("poet","person who writes poems","משורר","a person who writes poems",["pilot","painter"],[
 ("The {poet} read her new poem.","person who writes poems","The painter read her new poem."),
 ("He wanted to become a {poet}.","person who writes poems","He wanted to become a pilot."),
 ("A famous {poet} lived in that house.","person who writes poems","A famous painter lived in that house.")]),

]
build(W,'scripts/packBatch38.json')
