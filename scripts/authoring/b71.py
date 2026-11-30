import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("tooth","hard white thing used for biting","שן","one of the hard white parts in the mouth that you use to bite and chew",["nail","bone"],[
 ("The dentist pulled a {tooth}.","hard white thing used for biting","The dentist pulled a nail."),
 ("She brushes each {tooth} carefully.","hard white thing used for biting","She brushes each bone carefully."),
 ("My {tooth} hurts.","hard white thing used for biting","My nail hurts.")]),
("bath","wash in a tub of water","אמבטיה","a wash in a tub filled with water",["meal","nap"],[
 ("The baby had a {bath}.","wash in a tub of water","The baby had a nap."),
 ("The {bath} was too hot.","wash in a tub of water","The meal was too hot."),
 ("He felt better after a {bath}.","wash in a tub of water","He felt better after a nap.")]),
("lip","soft red edge of the mouth","שפה","one of the two soft red edges of the mouth",["knee","ear"],[
 ("She bit her {lip}.","soft red edge of the mouth","She bit her knee."),
 ("He has a cut on his {lip}.","soft red edge of the mouth","He has a cut on his ear."),
 ("The cold made her {lip} crack.","soft red edge of the mouth","The cold made her ear crack.")]),
("grass","short green plants in a field","עשב","short green plants that cover fields and lawns",["sand","snow"],[
 ("The cows eat {grass}.","short green plants in a field","The cows eat sand."),
 ("The children sat on the {grass}.","short green plants in a field","The children sat on the snow."),
 ("He cut the {grass} on Friday.","short green plants in a field","He cut the sand on Friday.")]),
("uniform","set of special clothes","מדים","special clothes that everyone in a group wears",["toy","tool"],[
 ("The nurse put on her {uniform}.","set of special clothes","The nurse put on her toy."),
 ("Each student wears a {uniform}.","set of special clothes","Each student wears a tool."),
 ("The {uniform} is blue.","set of special clothes","The toy is blue.")]),
("cheek","soft side of the face","לחי","the soft part on each side of the face",["elbow","ear"],[
 ("She kissed him on the {cheek}.","soft side of the face","She kissed him on the elbow."),
 ("A tear ran down his {cheek}.","soft side of the face","A tear ran down his elbow."),
 ("The baby has a round {cheek}.","soft side of the face","The baby has a round ear.")]),
("twin","brother or sister born at the same time","תאום","one of two children born to the same mother at the same time",["cousin","stranger"],[
 ("My {twin} looks just like me.","brother or sister born at the same time","My cousin looks just like me."),
 ("She has a {twin}.","brother or sister born at the same time","She has a stranger."),
 ("Her {twin} went to the same school.","brother or sister born at the same time","Her cousin went to the same school.")]),
("shower","wash under running water","מקלחת","a wash in which water falls on your body from above",["nap","walk"],[
 ("I take a {shower} every morning.","wash under running water","I take a nap every morning."),
 ("The {shower} was cold.","wash under running water","The walk was cold."),
 ("He sang during the {shower}.","wash under running water","He sang during the walk.")]),
("refugee","person who escapes from war to another country","פליט","a person who has to leave their country because of war or danger",["tourist","soldier"],[
 ("The {refugee} crossed the border.","person who escapes from war to another country","The tourist crossed the border."),
 ("The country welcomed each {refugee}.","person who escapes from war to another country","The country welcomed each soldier."),
 ("A {refugee} told us his story.","person who escapes from war to another country","A tourist told us his story.")]),
("stem","long thin part of a plant that holds the flower","גבעול","the long thin part of a plant that holds up the flower",["petal","seed"],[
 ("The bee sat on the {stem}.","long thin part of a plant that holds the flower","The bee sat on the petal."),
 ("She cut the {stem} with scissors.","long thin part of a plant that holds the flower","She cut the seed with scissors."),
 ("The {stem} bent in the wind.","long thin part of a plant that holds the flower","The petal bent in the wind.")]),
("height","tallness","גובה","how tall something or someone is",["color","price"],[
 ("The {height} of the tower is fifty meters.","tallness","The color of the tower is fifty meters."),
 ("He measured the child's {height}.","tallness","He measured the child's price."),
 ("The tree reached a great {height}.","tallness","The tree reached a great price.")]),
("depth","deepness","עומק","how deep something is",["weight","age"],[
 ("The {depth} of the lake is ten meters.","deepness","The weight of the lake is ten meters."),
 ("The divers measured the {depth}.","deepness","The divers measured the age."),
 ("The well reached a great {depth}.","deepness","The well reached a great weight.")]),
("invitation","card asking you to come to a party","הזמנה","a card or message that asks you to come to an event",["receipt","map"],[
 ("She sent the {invitation}.","card asking you to come to a party","She sent the receipt."),
 ("He accepted the {invitation}.","card asking you to come to a party","He accepted the map."),
 ("The {invitation} says the party starts at six.","card asking you to come to a party","The receipt says the party starts at six.")]),
]
build(W,'scripts/packBatch71.json')
