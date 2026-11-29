import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("bargain","thing you buy for less than the usual price","מציאה","something you buy for much less than its usual price",["luxury","fine"],[
 ("This jacket was a real {bargain}.","thing bought for less than the usual price","This jacket was a real luxury."),
 ("She loves to hunt for a {bargain}.","thing bought for less than the usual price","She loves to hunt for a luxury."),
 ("At that price, the car is a {bargain}.","thing bought for less than the usual price","At that price, the car is a luxury.")]),
("bonus","extra money given as a reward","בונוס","extra money that you get as a reward",["fine","tax"],[
 ("He got the {bonus} at the end of the year.","extra money given as a reward","He got the fine at the end of the year."),
 ("The company paid everyone the {bonus}.","extra money given as a reward","The company paid everyone the tax."),
 ("The {bonus} was a nice surprise.","extra money given as a reward","The fine was a nice surprise.")]),
("bundle","group of things tied together","חבילה","a number of things tied or wrapped together",["single item","crowd"],[
 ("He carried the {bundle} on his back.","group of things tied together","He carried the crowd on his back."),
 ("She tied the letters into a {bundle}.","group of things tied together","She tied the letters into a crowd."),
 ("The {bundle} was too heavy to lift.","group of things tied together","The crowd was too heavy to lift.")]),
("chunk","thick piece of something","חתיכה","a thick piece cut or broken off something",["crumb","drop"],[
 ("He cut a {chunk} of cheese.","thick piece","He cut a crumb of cheese."),
 ("A {chunk} of ice fell from the roof.","thick piece","A drop of ice fell from the roof."),
 ("She ate a big {chunk} of bread.","thick piece","She ate a big crumb of bread.")]),
("alien","creature from another planet","חייזר","a creature from another planet",["human","robot"],[
 ("The movie is about the {alien} who visits Earth.","creature from another planet","The movie is about the human who visits Earth."),
 ("The {alien} had green skin.","creature from another planet","The human had green skin."),
 ("The children drew the {alien}.","creature from another planet","The children drew the human.")]),
("ancestor","family member who lived long ago","אב קדמון","a person in your family who lived a long time ago",["descendant","neighbor"],[
 ("My {ancestor} came from Poland.","family member who lived long ago","My neighbor came from Poland."),
 ("She found a picture of the {ancestor}.","family member who lived long ago","She found a picture of the neighbor."),
 ("His {ancestor} built this house.","family member who lived long ago","His neighbor built this house.")]),
("auction","sale where people offer more and more money","מכירה פומבית","a sale where things go to the person who offers the most money",["shop","gift"],[
 ("The painting was sold at the {auction}.","sale where people offer more and more money","The painting was sold at the shop."),
 ("We went to the {auction} on Sunday.","sale where people offer more and more money","We went to the shop on Sunday."),
 ("The {auction} starts at noon.","sale where people offer more and more money","The shop starts at noon.")]),
("cone","shape with a round bottom and a pointed top","חרוט","a shape with a flat round bottom and a point at the top",["cube","ball"],[
 ("The clown wore the {cone} on his head.","shape with a round bottom and a pointed top","The clown wore the cube on his head."),
 ("She ate ice cream from a {cone}.","shape with a round bottom and a pointed top","She ate ice cream from a cube."),
 ("A traffic {cone} blocked the road.","shape with a round bottom and a pointed top","A traffic cube blocked the road.")]),
("dye","color that you put on cloth or hair","צבע","a substance used to change the color of cloth or hair",["glue","soap"],[
 ("She used the {dye} on the shirt.","color put on cloth","She used the glue on the shirt."),
 ("The {dye} stained her hands.","color put on cloth","The glue stained her hands."),
 ("He bought the {dye} at the store.","color put on hair","He bought the soap at the store.")]),
("deadline","last day or time to finish something","מועד אחרון","the last time by which you must finish something",["start","break"],[
 ("The {deadline} for the project is Friday.","last day to finish something","The start for the project is Friday."),
 ("She missed the {deadline}.","last time to finish something","She missed the start."),
 ("The {deadline} is tomorrow.","last time to finish something","The start is tomorrow.")]),
("container","box or jar for holding things","מכל","a box, bottle or jar that holds things",["lid","key"],[
 ("She kept the rice in the {container}.","box or jar for holding things","She kept the rice in the lid."),
 ("The {container} was empty.","box or jar for holding things","The lid was empty."),
 ("He put the leftovers in a {container}.","box or jar for holding things","He put the leftovers in a key.")]),
("dose","amount of medicine you take at one time","מנה","the amount of medicine you take at one time",["bottle","cure"],[
 ("Take one {dose} every morning.","amount of medicine taken at one time","Take one bottle every morning."),
 ("The doctor gave her a small {dose}.","amount of medicine taken at one time","The doctor gave her a small bottle."),
 ("The child needs a smaller {dose}.","amount of medicine taken at one time","The child needs a smaller bottle.")]),
("epidemic","sickness that spreads quickly to many people","מגפה","a sickness that spreads quickly to many people",["cure","vaccine"],[
 ("The {epidemic} spread across the country.","sickness that spreads quickly","The cure spread across the country."),
 ("Doctors tried to stop the {epidemic}.","sickness that spreads quickly","Doctors tried to stop the cure."),
 ("The {epidemic} closed the schools.","sickness that spreads quickly","The cure closed the schools.")]),
]
build(W,'scripts/packBatch51.json')
