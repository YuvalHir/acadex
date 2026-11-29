import sys;sys.path.insert(0,'/tmp')
from mk2 import build
W=[
("skirt","piece of clothing that hangs from the waist","חצאית","a piece of clothing that hangs from the waist",["helmet","glove"],[
 ("She wore a red {skirt} to the party.","piece of clothing that hangs from the waist","She wore a red helmet to the party."),
 ("The {skirt} was too long for her.","piece of clothing that hangs from the waist","The glove was too long for her."),
 ("I bought a new {skirt} yesterday.","piece of clothing that hangs from the waist","I bought a new helmet yesterday.")]),
("shelf","flat board on a wall for holding things","מדף","a flat board on a wall for holding things",["drawer","ceiling"],[
 ("Put the book on the {shelf}.","flat board on a wall for holding things","Put the book in the drawer."),
 ("The top {shelf} is too high for me.","flat board on a wall for holding things","The top drawer is too high for me."),
 ("He built a {shelf} for his toys.","flat board on a wall for holding things","He built a drawer for his toys.")]),
("cheese","food made from milk","גבינה","a food made from milk, often yellow or white",["bread","soup"],[
 ("I like {cheese} on my pizza.","food made from milk","I like bread on my pizza."),
 ("The mouse ate the {cheese}.","food made from milk","The mouse ate the bread."),
 ("She bought some {cheese} at the market.","food made from milk","She bought some soup at the market.")]),
("knife","sharp tool for cutting food","סכין","a sharp tool used for cutting",["spoon","fork"],[
 ("Be careful with that {knife}.","sharp tool for cutting food","Be careful with that spoon."),
 ("He cut the bread with a {knife}.","sharp tool for cutting food","He cut the bread with a spoon."),
 ("The {knife} is on the table.","sharp tool for cutting food","The fork is on the table.")]),
("castle","big old stone building where a king lived","טירה","a large old building with thick walls where a king or queen lived",["cottage","bridge"],[
 ("Princess Anna lived in a {castle}.","big old stone building with thick walls","Princess Anna lived in a cottage."),
 ("We saw the {castle} from the road.","big old stone building where a king lived","We saw the cottage from the road."),
 ("The {castle} has very thick walls.","big old stone building where a king lived","The bridge has very thick walls.")]),
("ocean","very large area of salt water","אוקיינוס","a very large area of salt water between continents",["lake","desert"],[
 ("The ship crossed the {ocean}.","very large area of salt water","The ship crossed the desert."),
 ("Whales live in the {ocean}.","very large area of salt water","Whales live in the lake."),
 ("The {ocean} was calm this morning.","very large area of salt water","The desert was calm this morning.")]),
("tent","shelter made of cloth that you sleep in outside","אוהל","a shelter made of cloth that you use when camping",["house","boat"],[
 ("We slept in a {tent} by the river.","shelter made of cloth that you sleep in outside","We slept in a house by the river."),
 ("The {tent} fell down in the wind.","shelter made of cloth that you sleep in outside","The house fell down in the wind."),
 ("Can you help me put up the {tent}?","shelter made of cloth that you sleep in outside","Can you help me put up the boat?")]),
("rice","small white grains that people cook and eat","אורז","small white grains that people cook and eat",["pasta","potato"],[
 ("We had chicken and {rice} for dinner.","small white grains that people cook and eat","We had chicken and pasta for dinner."),
 ("She cooked a pot of {rice}.","small white grains that people cook and eat","She cooked a pot of pasta."),
 ("Do you want more {rice}?","small white grains that people cook and eat","Do you want more pasta?")]),
("bell","metal object that rings","פעמון","a metal object that makes a ringing sound",["drum","whistle"],[
 ("The {bell} rang at noon.","metal object that rings","The drum rang at noon."),
 ("Ring the {bell} when you arrive.","metal object that rings","Beat the drum when you arrive."),
 ("The cow has a {bell} around its neck.","metal object that rings","The cow has a whistle around its neck.")]),
("envelope","paper cover for a letter","מעטפה","a flat paper cover that you put a letter in",["parcel","stamp"],[
 ("She put the letter in the {envelope}.","paper cover for a letter","She put the letter in the parcel."),
 ("The {envelope} was empty.","paper cover for a letter","The parcel was empty."),
 ("Write the address on the {envelope}.","paper cover for a letter","Write the address on the parcel.")]),
("carpet","thick cover for a floor","שטיח","a thick soft cover for a floor",["curtain","ceiling"],[
 ("The baby crawled on the {carpet}.","thick cover for a floor","The baby crawled on the curtain."),
 ("We need to clean the {carpet}.","thick cover for a floor","We need to clean the curtain."),
 ("They bought a new {carpet} for the living room.","thick cover for a floor","They bought a new curtain for the living room.")]),
("coin","small round piece of metal money","מטבע","a small round piece of metal used as money",["banknote","button"],[
 ("He found a {coin} on the street.","small round piece of metal money","He found a button on the street."),
 ("She dropped a {coin} into the box.","small round piece of metal money","She dropped a button into the box."),
 ("The old {coin} was made of silver.","small round piece of metal money","The old button was made of silver.")]),
("ugly","not nice to look at","מכוער","not nice to look at",["beautiful","pretty"],[
 ("The old building was {ugly}.","not nice to look at","The old building was beautiful."),
 ("The dog looked {ugly}.","unattractive","The dog looked beautiful."),
 ("I think the painting is {ugly}.","unattractive","I think the painting is beautiful.")]),
("lazy","not wanting to work","עצלן","not wanting to work or be active",["active","busy"],[
 ("He is very {lazy}.","unwilling to work","He is very busy."),
 ("My brother is {lazy} on weekends.","unwilling to work","My brother is busy on weekends."),
 ("Don't be so {lazy}.","unwilling to work","Don't be so busy.")]),
("weird","very strange","מוזר","very strange and hard to explain",["normal","ordinary"],[
 ("My dream last night was {weird}.","very strange","My dream last night was normal."),
 ("That noise is {weird}.","very strange","That noise is normal."),
 ("The story felt {weird}.","very strange","The story felt ordinary.")]),
("pale","light in color, with little color","חיוור","light in color, with little color in it",["dark","bright"],[
 ("Her face was {pale}.","light in color","Her face was dark."),
 ("The sky looks {pale} today.","light in color","The sky looks dark today."),
 ("His skin turned {pale}.","light in color","His skin turned dark.")]),
("wander","walk around without a goal","לשוטט","to walk around slowly with no clear goal",["march","rush"],[
 ("We like to {wander} through the old city.","walk around without a goal","We like to march through the old city."),
 ("Do not {wander} in the forest.","walk around without a goal","Do not rush in the forest."),
 ("He would {wander} along the beach for hours.","walk around without a goal","He would march along the beach for hours.")]),
("sigh","let out a long breath","לאנוח","to let out a long breath, showing you are tired or sad",["laugh","shout"],[
 ("She began to {sigh} with relief.","let out a long breath","She began to laugh with relief."),
 ("He would {sigh} whenever he saw the bill.","let out a long breath","He would shout whenever he saw the bill."),
 ("I heard him {sigh} loudly.","let out a long breath","I heard him shout loudly.")]),
("cough","push air out of your throat with a loud noise","להשתעל","to push air out of your throat with a sudden noise",["sneeze","yawn"],[
 ("He began to {cough} at night.","push air out of his throat with a noise","He began to yawn at night."),
 ("Please cover your mouth when you {cough}.","push air out of your throat with a noise","Please cover your mouth when you yawn."),
 ("I tried not to {cough}.","push air out of my throat with a noise","I tried not to yawn.")]),
("grin","smile widely","לחייך חיוך רחב","to smile widely",["frown","cry"],[
 ("He began to {grin} at me.","smile widely","He began to frown at me."),
 ("She could not help but {grin}.","smile widely","She could not help but cry."),
 ("The boy would {grin} when he won.","smile widely","The boy would frown when he won.")]),
]
build(W,'scripts/packBatch36.json')
