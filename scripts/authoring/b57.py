import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("pole","long thin post","עמוד","a long thin post made of wood or metal",["bowl","brick"],[
 ("A bird sat on the {pole}.","long thin post","A bird sat on the bowl."),
 ("He tied the rope to the {pole}.","long thin post","He tied the rope to the brick."),
 ("The {pole} fell during the storm.","long thin post","The bowl fell during the storm.")]),
("radius","distance from the center to the edge","רדיוס","the distance from the center of a circle to its edge",["color","weight"],[
 ("The {radius} is half of the diameter.","distance from the center to the edge","The color is half of the diameter."),
 ("Measure the {radius} with a ruler.","distance from the center to the edge","Measure the weight with a ruler."),
 ("Can you find the {radius} of this circle?","distance from the center to the edge","Can you find the color of this circle?")]),
("syllable","part of a word with one vowel sound","הברה","a part of a word that has one vowel sound",["sentence","paragraph"],[
 ("Clap once for each {syllable}.","part of a word with one vowel sound","Clap once for each sentence."),
 ("The first {syllable} is stressed.","part of a word with one vowel sound","The first paragraph is stressed."),
 ("Say the word one {syllable} at a time.","part of a word with one vowel sound","Say the word one sentence at a time.")]),
("textbook","book used for studying a subject","ספר לימוד","a book that students use to study a subject",["novel","newspaper"],[
 ("She read the {textbook} before the exam.","book used for studying a subject","She read the novel before the exam."),
 ("My {textbook} is heavy.","book used for studying a subject","My newspaper is heavy."),
 ("The teacher chose a new {textbook}.","book used for studying a subject","The teacher chose a new novel.")]),
("treaty","formal agreement between countries","הסכם","a formal written agreement between countries",["letter","flag"],[
 ("The countries signed the {treaty}.","formal agreement between countries","The countries signed the flag."),
 ("The {treaty} ended the fighting.","formal agreement between countries","The flag ended the fighting."),
 ("The president spoke about the {treaty}.","formal agreement between countries","The president spoke about the letter.")]),
("triangle","shape with three sides","משולש","a flat shape with three straight sides and three corners",["circle","square"],[
 ("She drew a {triangle} on the board.","shape with three sides","She drew a circle on the board."),
 ("The {triangle} has three corners.","shape with three sides","The square has three corners."),
 ("The sign is shaped like a {triangle}.","shape with three sides","The sign is shaped like a circle.")]),
("tumor","lump that grows in the body","גידול","a lump that grows in the body when cells grow in the wrong way",["scar","bruise"],[
 ("The doctor found a {tumor} in his lung.","lump that grows in the body","The doctor found a scar in his lung."),
 ("The {tumor} was removed.","lump that grows in the body","The bruise was removed."),
 ("The {tumor} is growing slowly.","lump that grows in the body","The scar is growing slowly.")]),
("workshop","room where things are made or fixed","בית מלאכה","a room or building where people make or fix things",["office","kitchen"],[
 ("My father fixes bikes in his {workshop}.","room where things are made or fixed","My father fixes bikes in his office."),
 ("She keeps her tools in the {workshop}.","room where things are made or fixed","She keeps her tools in the kitchen."),
 ("The {workshop} smells of wood.","room where things are made or fixed","The office smells of wood.")]),
("semester","half of a school year","סמסטר","one of the two main parts of a school or university year",["weekend","holiday"],[
 ("The first {semester} ends in January.","half of a school year","The first weekend ends in January."),
 ("She will study abroad next {semester}.","half of a school year","She will study abroad next holiday."),
 ("The {semester} is almost over.","half of a school year","The weekend is almost over.")]),
("tutor","private teacher","מורה פרטי","a teacher who works with one student or a small group",["doctor","driver"],[
 ("He hired a {tutor} to help him.","private teacher","He hired a doctor to help him."),
 ("The {tutor} came to our house on Tuesday.","private teacher","The driver came to our house on Tuesday."),
 ("My {tutor} explained the problem.","private teacher","My doctor explained the problem.")]),
]
build(W,'scripts/packBatch57.json')
