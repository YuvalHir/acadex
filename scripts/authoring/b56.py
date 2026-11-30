import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("missile","flying weapon that explodes","טיל","a weapon that flies through the air and explodes when it hits something",["kite","balloon"],[
 ("The army fired a {missile}.","flying weapon that explodes","The army fired a kite."),
 ("The {missile} hit the target.","flying weapon that explodes","The balloon hit the target."),
 ("The country built a new {missile}.","flying weapon that explodes","The country built a new kite.")]),
("parcel","package sent by post","חבילה","a package that is sent by post",["letter","suitcase"],[
 ("I got a {parcel} from my aunt.","package sent by post","I got a letter from my aunt."),
 ("The {parcel} arrived on Monday.","package sent by post","The suitcase arrived on Monday."),
 ("He carried the {parcel} to the post office.","package sent by post","He carried the suitcase to the post office.")]),
("peasant","poor farmer who lived long ago","איכר","a poor person who worked on the land in the past",["king","knight"],[
 ("The {peasant} worked in the field all day.","poor farmer who lived long ago","The king worked in the field all day."),
 ("A {peasant} sold eggs at the market.","poor farmer who lived long ago","A knight sold eggs at the market."),
 ("The king taxed every {peasant}.","poor farmer who lived long ago","The king taxed every knight.")]),
("predator","animal that hunts other animals","טורף","an animal that hunts and eats other animals",["pet","victim"],[
 ("The lion is a fierce {predator}.","animal that hunts other animals","The lion is a fierce pet."),
 ("The {predator} waited in the grass.","animal that hunts other animals","The pet waited in the grass."),
 ("Small fish hide from the {predator}.","animal that hunts other animals","Small fish hide from the victim.")]),
("prey","animal that others hunt","טרף","an animal that is hunted and eaten by another animal",["hunter","owner"],[
 ("The lion chased the {prey}.","animal that others hunt","The lion chased the hunter."),
 ("The {prey} ran into the forest.","animal that others hunt","The owner ran into the forest."),
 ("The wolf watched the {prey}.","animal that others hunt","The wolf watched the owner.")]),
("pulse","beat of the heart felt in the wrist","דופק","the regular beat of the heart that you can feel in your wrist",["breath","sneeze"],[
 ("The nurse checked his {pulse}.","beat of the heart felt in the wrist","The nurse checked his breath."),
 ("Her {pulse} was fast.","beat of the heart felt in the wrist","Her sneeze was fast."),
 ("He felt a weak {pulse}.","beat of the heart felt in the wrist","He felt a weak sneeze.")]),
("slot","narrow opening in a machine","חריץ","a narrow opening that you put something into, such as a coin",["button","screen"],[
 ("Put the coin in the {slot}.","narrow opening in a machine","Put the coin in the button."),
 ("The card went into the {slot}.","narrow opening in a machine","The card went into the screen."),
 ("The {slot} is too small.","narrow opening in a machine","The button is too small.")]),
("slab","thick flat piece of stone","לוח אבן","a thick flat piece of stone or concrete",["grain","drop"],[
 ("The workers lifted the {slab}.","thick flat piece of stone","The workers lifted the grain."),
 ("He sat on a {slab} by the river.","thick flat piece of stone","He sat on a drop by the river."),
 ("The {slab} was too heavy to move.","thick flat piece of stone","The drop was too heavy to move.")]),
("rainfall","amount of rain that falls","כמות גשם","the amount of rain that falls in a place",["wind","temperature"],[
 ("The {rainfall} was high this winter.","amount of rain that falls","The wind was high this winter."),
 ("Farmers depend on the {rainfall}.","amount of rain that falls","Farmers depend on the temperature."),
 ("The {rainfall} in the north is greater than in the south.","amount of rain that falls","The wind in the north is greater than in the south.")]),
("oxygen","gas that people breathe to stay alive","חמצן","the gas in the air that people and animals need to breathe",["smoke","dust"],[
 ("We need {oxygen} to live.","gas that people breathe to stay alive","We need smoke to live."),
 ("Plants give off {oxygen}.","gas that people breathe to stay alive","Plants give off dust."),
 ("There is little {oxygen} on the mountain top.","gas that people breathe to stay alive","There is little smoke on the mountain top.")]),
("mercury","silver metal that is a liquid","כספית","a heavy silver metal that is liquid at room temperature",["milk","oil"],[
 ("The old thermometer contains {mercury}.","silver metal that is a liquid","The old thermometer contains milk."),
 ("Be careful with the {mercury}.","silver metal that is a liquid","Be careful with the oil."),
 ("The lab spilled some {mercury}.","silver metal that is a liquid","The lab spilled some milk.")]),
]
build(W,'scripts/packBatch56.json')
