import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("rough","not smooth","מחוספס","not smooth; having a bumpy surface",["smooth","soft"],[
 ("The road was very {rough}.","uneven","The road was very smooth."),
 ("His hands felt {rough}.","dry and bumpy","His hands felt soft."),
 ("The surface of the wall is {rough}.","uneven","The surface of the wall is smooth.")]),
("grand","very large and impressive","מפואר","very large and impressive",["tiny","plain"],[
 ("The hotel was {grand}.","very large and impressive","The hotel was tiny."),
 ("The palace looks {grand}.","very large and impressive","The palace looks plain."),
 ("The hall was {grand} and full of light.","magnificent","The hall was plain and full of light.")]),
("aggressive","ready to attack others","תוקפני","ready to attack or argue with others",["friendly","calm"],[
 ("The dog looked {aggressive}.","ready to attack","The dog looked friendly."),
 ("He became {aggressive} when he lost.","ready to attack","He became calm when he lost."),
 ("The player was too {aggressive}.","ready to attack","The player was too friendly.")]),
("comprehensive","including everything","מקיף","including all or almost all the parts",["partial","brief"],[
 ("The report was {comprehensive}.","complete","The report was partial."),
 ("Her knowledge of history is {comprehensive}.","complete","Her knowledge of history is partial."),
 ("The guide is very {comprehensive}.","complete","The guide is very brief.")]),
("prompt","quick and on time","מיידי","done quickly and without delay",["slow","late"],[
 ("Her answer was {prompt}.","quick and on time","Her answer was slow."),
 ("The service was {prompt}.","quick and on time","The service was slow."),
 ("Their reply was very {prompt}.","quick and on time","Their reply was very late.")]),
("iron","hard gray metal","ברזל","a hard, heavy, gray metal",["wood","glass"],[
 ("The gate is made of {iron}.","hard gray metal","The gate is made of wood."),
 ("Blood contains {iron}.","hard gray metal","Blood contains wood."),
 ("The bridge was built with {iron}.","hard gray metal","The bridge was built with glass.")]),
("cloud","white or gray mass in the sky","ענן","a white or gray mass of water drops in the sky",["rock","wave"],[
 ("The sun went behind a {cloud}.","white or gray mass in the sky","The sun went behind a rock."),
 ("There is not a {cloud} in the sky.","white or gray mass","There is not a rock in the sky."),
 ("The plane flew above the {cloud}.","white or gray mass in the sky","The plane flew above the wave.")]),
("string","thin rope for tying things","חוט","a thin rope used for tying things",["chain","wire"],[
 ("He tied the box with a {string}.","thin rope for tying things","He tied the box with a chain."),
 ("The kite hangs on a long {string}.","thin rope","The kite hangs on a long chain."),
 ("She cut the {string} with scissors.","thin rope","She cut the chain with scissors.")]),
("shadow","dark shape made when light is blocked","צל","the dark shape on a surface where light is blocked",["mirror","reflection"],[
 ("The tree made a long {shadow}.","dark shape made when light is blocked","The tree made a long mirror."),
 ("I saw my {shadow} on the wall.","dark shape made when light is blocked","I saw my mirror on the wall."),
 ("A {shadow} moved across the floor.","dark shape made when light is blocked","A mirror moved across the floor.")]),
("web","net that a spider makes","קורים","a thin net of threads that a spider makes",["nest","cage"],[
 ("A spider sat in the middle of its {web}.","net that a spider makes","A spider sat in the middle of its nest."),
 ("The fly got caught in the {web}.","net that a spider makes","The fly got caught in the cage."),
 ("There is a {web} in the corner.","net that a spider makes","There is a nest in the corner.")]),
("giant","person or creature that is much bigger than normal","ענק","a creature in stories that is much bigger than a person",["dwarf","child"],[
 ("In the story, a {giant} lived on the hill.","creature much bigger than a person","In the story, a dwarf lived on the hill."),
 ("The {giant} stepped over the house.","creature much bigger than a person","The dwarf stepped over the house."),
 ("The boy was afraid of the {giant}.","creature much bigger than a person","The boy was afraid of the dwarf.")]),
("stream","small narrow river","נחל","a small, narrow river",["lake","ocean"],[
 ("We crossed the {stream} on stones.","small narrow river","We crossed the lake on stones."),
 ("A {stream} runs through the village.","small narrow river","A lake runs through the village."),
 ("The children played by the {stream}.","small narrow river","The children played by the ocean.")]),
("valley","low land between hills or mountains","עמק","low land between hills or mountains",["peak","cliff"],[
 ("The village lies in a green {valley}.","low land between hills","The village lies in a green peak."),
 ("A river runs through the {valley}.","low land between hills","A river runs through the peak."),
 ("Fog filled the {valley}.","low land between hills","Fog filled the cliff.")]),
("coal","black rock that people burn for heat","פחם","a hard black rock that people burn for heat",["sand","clay"],[
 ("The old train burned {coal}.","black rock that people burn for heat","The old train burned sand."),
 ("They dug for {coal} in the mine.","black rock that people burn for heat","They dug for sand in the mine."),
 ("The fire was made of {coal}.","black rock that people burn for heat","The fire was made of clay.")]),
]
build(W,'scripts/packBatch44.json')
