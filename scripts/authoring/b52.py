import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("fabric","cloth used for making clothes","בד","cloth made by weaving or knitting thread",["metal","paper"],[
 ("She chose a soft {fabric} for the dress.","cloth used for making clothes","She chose a soft metal for the dress."),
 ("The {fabric} feels smooth.","cloth used for making clothes","The paper feels smooth."),
 ("We bought the {fabric} at the market.","cloth used for making clothes","We bought the metal at the market.")]),
("fossil","remains of an ancient animal or plant in stone","מאובן","the remains of an ancient animal or plant found in rock",["feather","seed"],[
 ("The boy found the {fossil} on the beach.","remains of an ancient animal in stone","The boy found the feather on the beach."),
 ("Everyone admired the {fossil}.","remains of an ancient animal in stone","Everyone admired the seed."),
 ("Scientists studied the {fossil}.","remains of an ancient animal in stone","Scientists studied the seed.")]),
("fungus","plant-like living thing such as a mushroom","פטרייה","a living thing like a mushroom that grows on damp things",["flower","tree"],[
 ("The bread was covered with {fungus}.","mold","The bread was covered with flower."),
 ("A {fungus} grew on the wall.","plant-like living thing such as a mushroom","A flower grew on the wall."),
 ("This {fungus} can make you sick.","plant-like living thing such as a mushroom","This tree can make you sick.")]),
("ghost","spirit of a dead person","רוח רפאים","the spirit of a dead person that some people think they see",["doctor","neighbor"],[
 ("The children were afraid of the {ghost}.","spirit of a dead person","The children were afraid of the doctor."),
 ("They say a {ghost} lives in the old house.","spirit of a dead person","They say a doctor lives in the old house."),
 ("She saw the {ghost} at midnight.","spirit of a dead person","She saw the neighbor at midnight.")]),
("graph","drawing that shows numbers with lines or bars","גרף","a drawing that shows how numbers change, using lines or bars",["poem","letter"],[
 ("The teacher drew a {graph} on the board.","chart of numbers","The teacher drew a poem on the board."),
 ("The {graph} shows that sales are rising.","chart of numbers","The poem shows that sales are rising."),
 ("Look at the {graph} on page ten.","chart of numbers","Look at the letter on page ten.")]),
("habitat","natural home of an animal or plant","בית גידול","the natural place where an animal or plant lives",["zoo","cage"],[
 ("The forest is the bird's {habitat}.","natural home","The forest is the bird's zoo."),
 ("Pollution destroys the {habitat} of fish.","natural home","Pollution destroys the cage of fish."),
 ("The panda's {habitat} is shrinking.","natural home","The panda's cage is shrinking.")]),
("hawk","large bird that hunts small animals","נץ","a large bird that hunts small animals",["duck","parrot"],[
 ("The {hawk} flew over the field.","large bird that hunts small animals","The duck flew over the field."),
 ("A {hawk} caught the mouse.","large bird that hunts small animals","A duck caught the mouse."),
 ("We watched the {hawk} circle above us.","large bird that hunts small animals","We watched the parrot circle above us.")]),
("hedge","line of bushes growing as a fence","גדר חיה","a line of bushes that grow close together as a fence",["wall","gate"],[
 ("He cut the {hedge} on Saturday.","line of bushes growing as a fence","He cut the wall on Saturday."),
 ("The cat hid behind the {hedge}.","line of bushes growing as a fence","The cat hid behind the wall."),
 ("A tall {hedge} surrounds the garden.","line of bushes growing as a fence","A tall wall surrounds the garden.")]),
("horizon","line where the sky seems to meet the land or sea","אופק","the line in the distance where the sky seems to meet the earth or sea",["peak","shore"],[
 ("The sun sank below the {horizon}.","line where the sky meets the sea","The sun sank below the peak."),
 ("A ship appeared on the {horizon}.","line where the sky meets the sea","A ship appeared on the shore."),
 ("We looked toward the {horizon}.","line where the sky meets the sea","We looked toward the peak.")]),
("insect","small animal with six legs","חרק","a small animal with six legs and often wings",["bird","fish"],[
 ("The {insect} landed on my arm.","small animal with six legs","The bird landed on my arm."),
 ("The {insect} has two wings.","small animal with six legs","The fish has two wings."),
 ("She is afraid of every {insect}.","small animal with six legs","She is afraid of every bird.")]),
("injection","medicine put into your body with a needle","זריקה","a way of putting medicine into the body with a needle",["pill","bandage"],[
 ("The nurse gave him the {injection}.","medicine put into the body with a needle","The nurse gave him the pill."),
 ("The {injection} did not hurt.","medicine put into the body with a needle","The pill did not hurt."),
 ("She is afraid of the {injection}.","medicine put into the body with a needle","She is afraid of the pill.")]),
("homework","schoolwork","שיעורי בית","schoolwork that a student does at home",["vacation","classwork"],[
 ("I finished my {homework} before dinner.","schoolwork","I finished my vacation before dinner."),
 ("The teacher gave us a lot of {homework}.","schoolwork","The teacher gave us a lot of vacation."),
 ("He forgot to do his {homework}.","schoolwork","He forgot to do his vacation.")]),
]
build(W,'scripts/packBatch52.json')
