import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("lab","room for science experiments","מעבדה","a room where scientists do experiments",["library","gym"],[
 ("The students worked in the {lab}.","room for science experiments","The students worked in the library."),
 ("The {lab} is full of microscopes.","room for science experiments","The gym is full of microscopes."),
 ("She spent all day in the {lab}.","room for science experiments","She spent all day in the gym.")]),
("manuscript","text of a book before it is printed","כתב יד","the written or typed text of a book before it is printed",["printer","cover"],[
 ("The author sent the {manuscript} to the publisher.","text of a book before it is printed","The author sent the printer to the publisher."),
 ("The {manuscript} was written by hand.","text of a book before it is printed","The cover was written by hand."),
 ("They found an old {manuscript} in the library.","text of a book before it is printed","They found an old printer in the library.")]),
("mentor","experienced person who gives advice","מנטור","an experienced person who gives advice and help to someone younger",["rival","stranger"],[
 ("She is my {mentor} at work.","experienced person who gives advice","She is my rival at work."),
 ("He thanked his {mentor}.","experienced person who gives advice","He thanked his stranger."),
 ("My {mentor} taught me everything.","experienced person who gives advice","My stranger taught me everything.")]),
("nutrient","substance that living things need to grow","חומר מזין","a substance that plants, animals and people need to live and grow",["poison","toy"],[
 ("Vitamin C is a {nutrient}.","substance that living things need to grow","Vitamin C is a poison."),
 ("The soil lacks an important {nutrient}.","substance that living things need to grow","The soil lacks an important toy."),
 ("Plants take each {nutrient} from the soil.","substance that living things need to grow","Plants take each poison from the soil.")]),
("offspring","young born to an animal","צאצא","the young animal or animals born to a parent",["ancestor","parent"],[
 ("The lion fed its {offspring}.","young born to an animal","The lion fed its ancestor."),
 ("Each {offspring} looks like its mother.","young born to an animal","Each ancestor looks like its mother."),
 ("The bird protects its {offspring}.","young born to an animal","The bird protects its parent.")]),
("organism","living thing","אורגניזם","any living thing, such as a plant, an animal or a tiny germ",["machine","rock"],[
 ("A tiny {organism} lives in the water.","living thing","A tiny machine lives in the water."),
 ("Every {organism} needs food.","living thing","Every rock needs food."),
 ("The scientist studied the {organism} under a microscope.","living thing","The scientist studied the rock under a microscope.")]),
("outlet","place in a wall where you plug in a machine","שקע","a place in a wall where you plug in a machine to get electricity",["window","ceiling"],[
 ("Plug it into the {outlet}.","place in a wall where you plug in a machine","Plug it into the window."),
 ("The {outlet} does not work.","place in a wall where you plug in a machine","The ceiling does not work."),
 ("I need to find the {outlet}.","place in a wall where you plug in a machine","I need to find the window.")]),
("portfolio","folder of a person's best work","תיק עבודות","a folder of a person's best work that they show to others",["wallet","menu"],[
 ("She applied to the school with a {portfolio}.","folder of a person's best work","She applied to the school with a wallet."),
 ("The designer showed us the {portfolio}.","folder of a person's best work","The designer showed us the menu."),
 ("The {portfolio} had twenty drawings.","folder of a person's best work","The menu had twenty drawings.")]),
("syllabus","plan of what a course will teach","סילבוס","a plan that lists what a course will teach",["exam","uniform"],[
 ("The teacher gave us the {syllabus}.","plan of what a course will teach","The teacher gave us the exam."),
 ("Check the {syllabus} for the dates.","plan of what a course will teach","Check the uniform for the dates."),
 ("The {syllabus} includes three books.","plan of what a course will teach","The exam includes three books.")]),
("ritual","set of actions done the same way each time","טקס","a set of actions that people do in the same way each time",["accident","mistake"],[
 ("Drinking tea is a {ritual} in our family.","set of actions done the same way each time","Drinking tea is an accident in our family."),
 ("The priest performed the {ritual}.","set of actions done the same way each time","The priest performed the mistake."),
 ("The {ritual} takes place every spring.","set of actions done the same way each time","The accident takes place every spring.")]),
]
build(W,'scripts/packBatch62.json')
