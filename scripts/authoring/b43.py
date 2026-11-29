import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("voluntary","done by choice, not forced","מרצון","done by choice, not because someone forces you",["compulsory","paid"],[
 ("The class is {voluntary}.","done by choice","The class is compulsory."),
 ("Joining the club is {voluntary}.","done by choice","Joining the club is compulsory."),
 ("The extra work is {voluntary}.","done by choice","The extra work is compulsory.")]),
("organic","grown without chemicals","אורגני","grown without chemicals",["frozen","artificial"],[
 ("These apples are {organic}.","grown without chemicals","These apples are artificial."),
 ("The milk is {organic}.","from farms without chemicals","The milk is artificial."),
 ("Is the cotton {organic}?","grown without chemicals","Is the cotton artificial?")]),
("continuous","never stopping","רצוף","going on without any break",["brief","broken"],[
 ("The noise was {continuous}.","never stopping","The noise was brief."),
 ("The rain was {continuous} all night.","never stopping","The rain was brief all night."),
 ("The line of cars looked {continuous}.","endless","The line of cars looked broken.")]),
("royal","of a king or queen","מלכותי","connected with a king or queen",["common","poor"],[
 ("The palace is {royal}.","of a king or queen","The palace is common."),
 ("The wedding was {royal}.","of a king or queen","The wedding was common."),
 ("The family is {royal}.","of a king or queen","The family is poor.")]),
("historic","important in history","היסטורי","important in the history of a place or people",["modern","ordinary"],[
 ("The old bridge is {historic}.","important in history","The old bridge is modern."),
 ("That day was {historic}.","important in history","That day was ordinary."),
 ("The town center is {historic}.","important in history","The town center is modern.")]),
("democratic","ruled by the people's votes","דמוקרטי","ruled by the votes of the people",["royal","strict"],[
 ("The country is {democratic}.","ruled by the people's votes","The country is royal."),
 ("Our school council is {democratic}.","ruled by votes","Our school council is strict."),
 ("The new government is {democratic}.","ruled by the people's votes","The new government is royal.")]),
("romantic","full of love","רומנטי","full of love and strong feelings",["boring","angry"],[
 ("The dinner was very {romantic}.","full of love","The dinner was very boring."),
 ("The movie is {romantic}.","full of love","The movie is boring."),
 ("The evening felt {romantic}.","full of love","The evening felt boring.")]),
("unknown","not known","לא ידוע","not known by anyone",["famous","clear"],[
 ("The cause of the fire is {unknown}.","not known","The cause of the fire is clear."),
 ("His name is {unknown}.","not known","His name is famous."),
 ("The writer is still {unknown}.","not known","The writer is still famous.")]),
("boost","make bigger or stronger","להגביר","to make something bigger or stronger",["lower","stop"],[
 ("Sleep can {boost} your energy.","raise","Sleep can lower your energy."),
 ("This will {boost} sales.","raise","This will lower sales."),
 ("Good news can {boost} your mood.","raise","Good news can lower your mood.")]),
("evolve","change slowly over time","להתפתח","to change slowly over a long time",["freeze","vanish"],[
 ("Animals {evolve} over millions of years.","change little by little","Animals freeze over millions of years."),
 ("The language will {evolve}.","change slowly over time","The language will vanish."),
 ("Her ideas began to {evolve}.","change slowly over time","Her ideas began to vanish.")]),
]
build(W,'scripts/packBatch43.json')
