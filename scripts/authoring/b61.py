import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("cylinder","tube-shaped solid with round ends","גליל","a solid shape like a tube with two flat round ends",["cube","cone"],[
 ("A can is shaped like a {cylinder}.","tube-shaped solid with round ends","A can is shaped like a cube."),
 ("The {cylinder} has two flat circles.","tube-shaped solid with round ends","The cone has two flat circles."),
 ("He drew a {cylinder} on the board.","tube-shaped solid with round ends","He drew a cube on the board.")]),
("diameter","distance across a circle","קוטר","the distance across a circle, measured through its center",["speed","length"],[
 ("Measure the {diameter} with a ruler.","distance across a circle","Measure the speed with a ruler."),
 ("The {diameter} is twice the radius.","distance across a circle","The speed is twice the radius."),
 ("The pipe has a {diameter} of ten centimeters.","distance across a circle","The pipe has a speed of ten centimeters.")]),
("donor","person who gives blood or money to help","תורם","a person who gives something, such as blood or money, to help others",["patient","thief"],[
 ("The {donor} gave blood.","person who gives blood or money to help","The patient gave blood."),
 ("We thanked the {donor}.","person who gives blood or money to help","We thanked the thief."),
 ("A kind {donor} gave money for the school.","person who gives blood or money to help","A kind thief gave money for the school.")]),
("dialect","form of a language used in one area","ניב","a form of a language that is spoken in one area",["alphabet","dictionary"],[
 ("People in the north speak a different {dialect}.","form of a language used in one area","People in the north speak a different alphabet."),
 ("I could not understand the local {dialect}.","form of a language used in one area","I could not understand the local alphabet."),
 ("The {dialect} has words that others do not know.","form of a language used in one area","The dictionary has words that others do not know.")]),
("appendix","extra section at the end of a book","נספח","an extra section at the end of a book with more information",["cover","title"],[
 ("Look at the {appendix} for the tables.","extra section at the end of a book","Look at the cover for the tables."),
 ("The map is in the {appendix}.","extra section at the end of a book","The map is in the title."),
 ("The author added an {appendix}.","extra section at the end of a book","The author added a title.")]),
("bracket","metal support that holds a shelf","תושבת","a metal support fixed to a wall that holds up a shelf",["carpet","lamp"],[
 ("The shelf hangs on a {bracket}.","metal support that holds a shelf","The shelf hangs on a carpet."),
 ("He screwed the {bracket} to the wall.","metal support that holds a shelf","He screwed the lamp to the wall."),
 ("The {bracket} is rusty.","metal support that holds a shelf","The carpet is rusty.")]),
("artwork","painting or sculpture","יצירת אמנות","a painting, drawing or sculpture made as art",["tool","toy"],[
 ("The museum bought the {artwork}.","painting or sculpture","The museum bought the tool."),
 ("She hung the {artwork} in the hall.","painting or sculpture","She hung the toy in the hall."),
 ("The {artwork} sold for a lot of money.","painting or sculpture","The toy sold for a lot of money.")]),
("handout","page given out to students","דף עזר","a page of information that a teacher gives to students",["exam","invoice"],[
 ("The teacher gave us a {handout}.","page given out to students","The teacher gave us an exam."),
 ("I lost the {handout}.","page given out to students","I lost the invoice."),
 ("Read the {handout} before class.","page given out to students","Read the exam before class.")]),
("hydrogen","very light gas","מימן","the lightest gas, which is found in water",["iron","sand"],[
 ("Water contains {hydrogen} and oxygen.","very light gas","Water contains iron and oxygen."),
 ("The balloon was filled with {hydrogen}.","very light gas","The balloon was filled with sand."),
 ("Scientists use {hydrogen} as fuel.","very light gas","Scientists use sand as fuel.")]),
("hormone","chemical made in the body","הורמון","a chemical made in the body that controls how it grows and works",["vitamin","germ"],[
 ("The body makes a {hormone} that controls growth.","chemical made in the body","The body makes a vitamin that controls growth."),
 ("A {hormone} tells the body to grow.","chemical made in the body","A germ tells the body to grow."),
 ("The gland releases the {hormone} into the blood.","chemical made in the body","The gland releases the vitamin into the blood.")]),
]
build(W,'scripts/packBatch61.json')
