import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('ethical','morally right','אתי','following ideas of what is morally right and fair',['cruel','illegal'],[
 ('It is not {ethical} to cheat on a test.','fair','It is not illegal to cheat on a test.'),
 ('The doctor made the {ethical} choice.','honest','The doctor made the cruel choice.'),
 ('The company has {ethical} rules.','fair','The company has cruel rules.')]),
('elastic','stretchy','אלסטי','able to stretch and then go back to its shape',['stiff','hard'],[
 ('The belt is made of {elastic} cloth.','stretchy','The belt is made of stiff cloth.'),
 ('A rubber band is very {elastic}.','stretchy','A rubber band is very stiff.'),
 ('Her skin was {elastic} and young.','stretchy','Her skin was hard and young.')]),
('grammatical','correct in grammar','דקדוקי','following the rules of grammar',['wrong','random'],[
 ('Is this sentence {grammatical}?','correct','Is this sentence wrong?'),
 ('He made a {grammatical} mistake in the essay.','language','He made a random mistake in the essay.'),
 ('The teacher checked the {grammatical} structure.','language','The teacher checked the random structure.')]),
('halfway','in the middle','באמצע הדרך','at the middle point between two places or times',['completely','never'],[
 ('We stopped {halfway} up the hill.','midway','We stopped completely up the hill.'),
 ('The game was {halfway} over.','midway','The game was completely over.'),
 ('She is {halfway} through the book.','midway','She is completely through the book.')]),
('herbicide','weed killer','קוטל עשבים','a chemical used to kill unwanted plants',['fertilizer','seed'],[
 ('The farmer sprayed {herbicide} on the field.','weed killer','The farmer sprayed fertilizer on the field.'),
 ('This {herbicide} kills weeds in a day.','spray','This fertilizer kills weeds in a day.'),
 ('Some {herbicide} can harm bees.','spray','Some seed can harm bees.')]),
('indigenous','native to a place','ילידי','belonging to the place where it is found from the earliest times',['foreign','new'],[
 ('Kangaroos are {indigenous} to Australia.','native','Kangaroos are foreign to Australia.'),
 ('The {indigenous} people kept their language.','native','The foreign people kept their language.'),
 ('Many {indigenous} plants grow here.','native','Many foreign plants grow here.')]),
('domination','control over others','שליטה','power or control over other people or places',['freedom','help'],[
 ('The empire fought for {domination} of the sea.','control','The empire fought for freedom of the sea.'),
 ('His {domination} of the meeting annoyed everyone.','control','His help of the meeting annoyed everyone.'),
 ('World {domination} was his secret dream.','control','World help was his secret dream.')]),
('empirical','based on tests','אמפירי','based on what is seen or tested, not on theory',['imaginary','guessed'],[
 ('The study gave {empirical} evidence.','tested','The study gave imaginary evidence.'),
 ('They need {empirical} proof, not opinions.','tested','They need imaginary proof, not opinions.'),
 ('Science is built on {empirical} data.','tested','Science is built on imaginary data.')]),
]
build(W,'scripts/packBatch125.json')
