import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("assembly","meeting of the whole school","אסיפה","a meeting of all the students and teachers in a school",["lunch","exam"],[
 ("The principal spoke at the {assembly}.","meeting of the whole school","The principal spoke at the lunch."),
 ("The students gathered for the {assembly}.","meeting of the whole school","The students gathered for the exam."),
 ("We sat in the hall during the {assembly}.","meeting of the whole school","We sat in the hall during the lunch.")]),
("defect","fault in how something was made","פגם","a fault or problem in something that was made",["label","price"],[
 ("The car has a {defect} in the brakes.","fault in how something was made","The car has a label in the brakes."),
 ("The company found a {defect}.","fault in how something was made","The company found a price."),
 ("We returned the toy because of a {defect}.","fault in how something was made","We returned the toy because of a label.")]),
("invasion","attack that sends an army into another country","פלישה","an attack in which an army enters another country",["holiday","trade"],[
 ("The {invasion} began at dawn.","attack that sends an army into another country","The holiday began at dawn."),
 ("The country prepared for the {invasion}.","attack that sends an army into another country","The country prepared for the holiday."),
 ("Thousands fled during the {invasion}.","attack that sends an army into another country","Thousands fled during the trade.")]),
("layout","arrangement of the parts","פריסה","the way the parts of something are arranged",["topic","price"],[
 ("The designer changed the {layout}.","arrangement of the parts","The designer changed the topic."),
 ("The new {layout} makes the room bigger.","arrangement of the parts","The new price makes the room bigger."),
 ("Check the {layout} of the page before printing.","arrangement of the parts","Check the topic of the page before printing.")]),
("leisure","free time","פנאי","time when you are free to do what you enjoy",["traffic","danger"],[
 ("He reads for {leisure}.","free time","He reads for traffic."),
 ("She has little {leisure}.","free time","She has little danger."),
 ("They spent their {leisure} at the beach.","free time","They spent their danger at the beach.")]),
("node","point where lines meet","צומת","a point where two or more lines meet",["line","circle"],[
 ("Each {node} connects to three others.","point where lines meet","Each line connects to three others."),
 ("The network has a broken {node}.","point where lines meet","The network has a broken circle."),
 ("Draw a dot at the {node}.","point where lines meet","Draw a dot at the circle.")]),
("probe","device sent to explore a place","גשושית","a device sent into space or the sea to explore and send back information",["kettle","carpet"],[
 ("The {probe} landed on Mars.","device sent to explore a place","The kettle landed on Mars."),
 ("NASA launched a {probe} to Jupiter.","device sent to explore a place","NASA launched a carpet to Jupiter."),
 ("The {probe} sent back pictures.","device sent to explore a place","The kettle sent back pictures.")]),
("realm","kingdom","ממלכה","a kingdom or country ruled by a king or queen",["kitchen","sandwich"],[
 ("The king ruled the {realm}.","kingdom","The king ruled the kitchen."),
 ("Peace came to the {realm}.","kingdom","Peace came to the sandwich."),
 ("Dragons lived in the {realm}.","kingdom","Dragons lived in the kitchen.")]),
("scenario","situation that might happen","תרחיש","a situation that you imagine might happen",["building","spoon"],[
 ("In the worst {scenario}, we lose everything.","situation that might happen","In the worst building, we lose everything."),
 ("The teacher described a {scenario}.","situation that might happen","The teacher described a spoon."),
 ("The {scenario} is not likely.","situation that might happen","The building is not likely.")]),
("surplus","leftover supply","עודף","an amount of something that is more than you need",["debt","loss"],[
 ("The farm had a {surplus} of wheat.","leftover supply","The farm had a debt of wheat."),
 ("The country sold its {surplus}.","leftover supply","The country sold its loss."),
 ("The {surplus} was given to the poor.","leftover supply","The loss was given to the poor.")]),
("trajectory","path of a flying object","מסלול","the curved path that a flying object follows",["weight","name"],[
 ("The rocket changed its {trajectory}.","path of a flying object","The rocket changed its weight."),
 ("The {trajectory} of the ball was high.","path of a flying object","The weight of the ball was high."),
 ("Scientists calculated the {trajectory}.","path of a flying object","Scientists calculated the name.")]),
]
build(W,'scripts/packBatch74.json')
