import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("golf","game played with clubs and a small ball","גולף","a game in which people hit a small ball into holes with a club",["chess","soccer"],[
 ("He plays {golf} every Sunday.","game played with clubs and a small ball","He plays chess every Sunday."),
 ("We watched {golf} on TV.","game played with clubs and a small ball","We watched soccer on TV."),
 ("My father loves {golf}.","game played with clubs and a small ball","My father loves chess.")]),
("mystery","strange thing nobody can explain","תעלומה","something strange that nobody can explain",["gift","habit"],[
 ("The missing key is a {mystery}.","strange thing nobody can explain","The missing key is a gift."),
 ("The police solved the {mystery}.","strange thing nobody can explain","The police solved the habit."),
 ("The cause of the fire is still a {mystery}.","strange thing nobody can explain","The cause of the fire is still a gift.")]),
("magic","power to do impossible things","קסם","a special power that makes impossible things happen",["luck","music"],[
 ("The wizard used {magic}.","power to do impossible things","The wizard used luck."),
 ("She believes in {magic}.","power to do impossible things","She believes in music."),
 ("The trick looked like {magic}.","power to do impossible things","The trick looked like luck.")]),
("carbon","black substance found in coal","פחמן","a black substance found in coal, diamonds and all living things",["iron","glass"],[
 ("Diamonds are made of {carbon}.","black substance found in coal","Diamonds are made of glass."),
 ("Coal is mostly {carbon}.","black substance found in coal","Coal is mostly iron."),
 ("All living things contain {carbon}.","black substance found in coal","All living things contain glass.")]),
("friction","force that slows things that rub together","חיכוך","a force that slows down things that rub against each other",["light","sound"],[
 ("Ice has little {friction}.","force that slows things that rub together","Ice has little light."),
 ("Rubbing your hands creates {friction}.","force that slows things that rub together","Rubbing your hands creates sound."),
 ("The brakes use {friction} to stop the car.","force that slows things that rub together","The brakes use light to stop the car.")]),
("gravity","force that pulls things toward the Earth","כוח משיכה","the force that pulls things down toward the Earth",["wind","heat"],[
 ("The apple fell because of {gravity}.","force that pulls things toward the Earth","The apple fell because of wind."),
 ("There is less {gravity} on the moon.","force that pulls things toward the Earth","There is less heat on the moon."),
 ("Astronauts float because there is no {gravity}.","force that pulls things toward the Earth","Astronauts float because there is no heat.")]),
("footnote","note at the bottom of a page","הערת שוליים","a short note at the bottom of a page that gives more information",["headline","title"],[
 ("Read the {footnote} on page ten.","note at the bottom of a page","Read the headline on page ten."),
 ("The {footnote} explains the word.","note at the bottom of a page","The title explains the word."),
 ("He added a {footnote}.","note at the bottom of a page","He added a title.")]),
("myth","old story about gods or heroes","מיתוס","an old story about gods or heroes that people told long ago",["report","recipe"],[
 ("We read the {myth} in class.","old story about gods or heroes","We read the report in class."),
 ("The {myth} is thousands of years old.","old story about gods or heroes","The recipe is thousands of years old."),
 ("The {myth} tells how the world began.","old story about gods or heroes","The report tells how the world began.")]),
("marker","thick colored pen","טוש","a thick pen with colored ink",["eraser","stamp"],[
 ("She wrote on the board with a {marker}.","thick colored pen","She wrote on the board with an eraser."),
 ("The {marker} ran out of ink.","thick colored pen","The stamp ran out of ink."),
 ("I need a {marker} for the poster.","thick colored pen","I need a stamp for the poster.")]),
("vegetation","plant life","צמחייה","all the plants that grow in a place",["traffic","furniture"],[
 ("The jungle has thick {vegetation}.","plant life","The jungle has thick traffic."),
 ("The desert has little {vegetation}.","plant life","The desert has little furniture."),
 ("Fire destroyed the {vegetation}.","plant life","Fire destroyed the furniture.")]),
]
build(W,'scripts/packBatch64.json')
