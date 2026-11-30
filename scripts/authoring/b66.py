import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("server","computer that stores websites and data","שרת","a powerful computer that stores websites and data for other computers",["keyboard","printer"],[
 ("The website is down because the {server} crashed.","computer that stores websites and data","The website is down because the keyboard crashed."),
 ("The {server} stores all our files.","computer that stores websites and data","The printer stores all our files."),
 ("He restarted the {server}.","computer that stores websites and data","He restarted the keyboard.")]),
("chamber","large room used for a special purpose","לשכה","a large room used for meetings or another special purpose",["garden","tent"],[
 ("The senators met in the {chamber}.","large room used for a special purpose","The senators met in the garden."),
 ("The {chamber} was silent.","large room used for a special purpose","The tent was silent."),
 ("A guard stood at the door of the {chamber}.","large room used for a special purpose","A guard stood at the door of the garden.")]),
("trick","clever act that fools people","תעלול","a clever act that fools or amuses people",["gift","rule"],[
 ("The magician showed us a {trick}.","clever act that fools people","The magician showed us a gift."),
 ("He played a {trick} on his brother.","clever act that fools people","He played a rule on his brother."),
 ("I know how he did the {trick}.","clever act that fools people","I know how he did the gift.")]),
("clothing","things people wear","ביגוד","the things that people wear, such as shirts and pants",["furniture","luggage"],[
 ("He packed {clothing} for the trip.","things people wear","He packed furniture for the trip."),
 ("The shop sells {clothing}.","things people wear","The shop sells furniture."),
 ("She gave old {clothing} to charity.","things people wear","She gave old luggage to charity.")]),
("gauge","tool that measures an amount","מד","a tool that measures an amount, such as fuel or pressure",["lock","spring"],[
 ("Check the {gauge} before you drive.","tool that measures an amount","Check the lock before you drive."),
 ("The {gauge} shows how much gas is left.","tool that measures an amount","The spring shows how much gas is left."),
 ("The {gauge} was broken.","tool that measures an amount","The lock was broken.")]),
("helix","spiral shape","סליל","a shape that winds around like a spiral or a spring",["line","circle"],[
 ("DNA has the shape of a {helix}.","spiral shape","DNA has the shape of a line."),
 ("The stairs wound up like a {helix}.","spiral shape","The stairs wound up like a circle."),
 ("The scientists drew a {helix}.","spiral shape","The scientists drew a line.")]),
("forum","place for public discussion","פורום","a place, often online, where people discuss a subject",["bakery","garage"],[
 ("He posted a question on the {forum}.","place for public discussion","He posted a question on the bakery."),
 ("She joined an online {forum}.","place for public discussion","She joined an online garage."),
 ("The {forum} was open to everyone.","place for public discussion","The garage was open to everyone.")]),
("scripture","holy book of a religion","כתבי קודש","the holy book or holy writings of a religion",["newspaper","comic"],[
 ("The priest read from the {scripture}.","holy book of a religion","The priest read from the newspaper."),
 ("They studied the {scripture} each week.","holy book of a religion","They studied the comic each week."),
 ("The {scripture} is many years old.","holy book of a religion","The newspaper is many years old.")]),
("delta","flat land where a river meets the sea","דלתא","the flat land where a river splits and flows into the sea",["mountain","cave"],[
 ("The river formed a {delta}.","flat land where a river meets the sea","The river formed a mountain."),
 ("Sand and mud build up in the {delta}.","flat land where a river meets the sea","Sand and mud build up in the cave."),
 ("Many birds live in the {delta}.","flat land where a river meets the sea","Many birds live in the cave.")]),
]
build(W,'scripts/packBatch66.json')
