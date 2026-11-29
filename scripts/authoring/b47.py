import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("alarm","loud sound that warns you of danger","אזעקה","a loud sound that warns you of danger",["whisper","song"],[
 ("The {alarm} woke everyone up.","loud warning sound","The whisper woke everyone up."),
 ("She turned off the {alarm}.","loud warning sound","She turned off the whisper."),
 ("The {alarm} went off in the night.","loud warning sound","The song went off in the night.")]),
("flood","large amount of water covering dry land","שיטפון","a large amount of water that covers dry land",["drought","fire"],[
 ("The {flood} destroyed many houses.","large amount of water over dry land","The drought destroyed many houses."),
 ("Heavy rain caused a {flood}.","large amount of water over dry land","Heavy rain caused a drought."),
 ("The village was hit by a {flood}.","large amount of water over dry land","The village was hit by a drought.")]),
("desert","very dry area with sand and few plants","מדבר","a very dry area with sand and few plants",["jungle","meadow"],[
 ("Camels can cross the {desert}.","very dry area with sand","Camels can cross the jungle."),
 ("It hardly rains in the {desert}.","very dry area with sand","It hardly rains in the jungle."),
 ("We drove through the {desert} all day.","very dry area with sand","We drove through the jungle all day.")]),
("laboratory","room where scientists do experiments","מעבדה","a room where scientists do tests and experiments",["library","kitchen"],[
 ("The scientist works in a {laboratory}.","room where scientists do experiments","The scientist works in a library."),
 ("Students visited the {laboratory}.","room where scientists do experiments","Students visited the library."),
 ("The {laboratory} was full of test tubes.","room where scientists do experiments","The library was full of test tubes.")]),
("champion","person who wins a contest","אלוף","a person who has won a big contest",["loser","judge"],[
 ("She is a {champion}.","person who has won a big contest","She is a loser."),
 ("The {champion} held up the cup.","person who has won a big contest","The loser held up the cup."),
 ("He became a {champion} at fifteen.","person who wins big contests","He became a loser at fifteen.")]),
("mess","untidy or dirty place","בלגן","a place that is untidy or dirty",["order","garden"],[
 ("Your room is a total {mess}.","untidy place","Your room is a total order."),
 ("The kitchen was a complete {mess}.","untidy place","The kitchen was a complete order."),
 ("The children left the {mess} on the floor.","untidy place","The children left the order on the floor.")]),
("jury","group of people who decide in a court case","חבר מושבעים","a group of people who decide if someone is guilty in a court",["audience","crowd"],[
 ("The {jury} found him guilty.","group who decide in a court case","The audience found him guilty."),
 ("The {jury} listened to the witness.","group who decide in a court case","The audience listened to the witness."),
 ("The {jury} needed two days to decide.","group who decide in a court case","The audience needed two days to decide.")]),
("joy","great happiness","שמחה","a feeling of great happiness",["sadness","fear"],[
 ("She jumped for {joy}.","great happiness","She jumped for sadness."),
 ("The news filled us with {joy}.","great happiness","The news filled us with sadness."),
 ("Children are full of {joy}.","great happiness","Children are full of fear.")]),
("anger","strong feeling when you are very upset","כעס","the strong feeling you have when you are very upset at someone",["delight","calm"],[
 ("He shouted in {anger}.","strong upset feeling","He shouted in delight."),
 ("Her face was red with {anger}.","strong upset feeling","Her face was red with delight."),
 ("They could not hide their {anger}.","strong upset feeling","They could not hide their delight.")]),
("poverty","state of being very poor","עוני","the state of having very little money",["wealth","health"],[
 ("Many families live in {poverty}.","the state of being very poor","Many families live in wealth."),
 ("He grew up in {poverty}.","the state of being very poor","He grew up in wealth."),
 ("The new job helped them escape {poverty}.","the state of being very poor","The new job helped them escape wealth.")]),
("humor","quality of being funny","הומור","the quality of being funny",["anger","silence"],[
 ("She has a great sense of {humor}.","being funny","She has a great sense of anger."),
 ("The movie is full of {humor}.","jokes","The movie is full of anger."),
 ("He used {humor} to calm everyone down.","jokes","He used anger to calm everyone down.")]),
]
build(W,'scripts/packBatch47.json')
