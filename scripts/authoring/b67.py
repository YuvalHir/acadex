import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("infant","very young baby","תינוק","a very young baby",["teenager","grandfather"],[
 ("The {infant} slept all night.","very young baby","The teenager slept all night."),
 ("The mother held the {infant}.","very young baby","The mother held the grandfather."),
 ("She is caring for the {infant}.","very young baby","She is caring for the teenager.")]),
("virus","tiny germ that makes people sick","וירוס","a tiny germ that can make people or animals sick",["medicine","bandage"],[
 ("The {virus} spread quickly.","tiny germ that makes people sick","The medicine spread quickly."),
 ("A {virus} caused the fever.","tiny germ that makes people sick","A bandage caused the fever."),
 ("The doctor said it was a {virus}.","tiny germ that makes people sick","The doctor said it was a bandage.")]),
("angle","space between two lines that meet","זווית","the space between two lines that meet, measured in degrees",["color","length"],[
 ("Measure the {angle} with a protractor.","space between two lines that meet","Measure the color with a protractor."),
 ("The {angle} is ninety degrees.","space between two lines that meet","The length is ninety degrees."),
 ("The teacher drew the {angle} on the board.","space between two lines that meet","The teacher drew the color on the board.")]),
("motor","machine that makes things move","מנוע","a machine that uses power to make things move",["seat","window"],[
 ("The boat has a small {motor}.","machine that makes things move","The boat has a small seat."),
 ("He fixed the {motor}.","machine that makes things move","He fixed the window."),
 ("The {motor} started with a loud noise.","machine that makes things move","The seat started with a loud noise.")]),
("forecast","prediction of future weather","תחזית","a statement about what the weather will be like",["diary","postcard"],[
 ("The {forecast} says it will rain.","prediction of future weather","The diary says it will rain."),
 ("Check the {forecast} before the hike.","prediction of future weather","Check the postcard before the hike."),
 ("The {forecast} was wrong.","prediction of future weather","The diary was wrong.")]),
("surgery","operation by a doctor","ניתוח","medical treatment in which a doctor cuts the body to fix a problem",["vacation","exam"],[
 ("He needs {surgery} on his knee.","operation by a doctor","He needs vacation on his knee."),
 ("She recovered after {surgery}.","operation by a doctor","She recovered after vacation."),
 ("The {surgery} took three hours.","operation by a doctor","The exam took three hours.")]),
("composer","person who writes music","מלחין","a person who writes music",["painter","poet"],[
 ("Mozart was a famous {composer}.","person who writes music","Mozart was a famous painter."),
 ("The {composer} wrote the song in one day.","person who writes music","The poet wrote the song in one day."),
 ("The {composer} sat at the piano.","person who writes music","The painter sat at the piano.")]),
("physician","doctor","רופא","a doctor who treats sick people",["lawyer","pilot"],[
 ("The {physician} examined the patient.","doctor","The lawyer examined the patient."),
 ("She works as a {physician}.","doctor","She works as a pilot."),
 ("My {physician} gave me medicine.","doctor","My lawyer gave me medicine.")]),
("antibiotic","medicine that kills germs","אנטיביוטיקה","a medicine that kills the germs that cause infections",["bandage","cream"],[
 ("The doctor prescribed the {antibiotic}.","medicine that kills germs","The doctor prescribed the bandage."),
 ("Take the {antibiotic} twice a day.","medicine that kills germs","Take the cream twice a day."),
 ("The {antibiotic} cured the infection.","medicine that kills germs","The bandage cured the infection.")]),
("nucleus","center of a cell or an atom","גרעין","the central part of a cell or an atom",["skin","tail"],[
 ("The {nucleus} controls the cell.","center of a cell or an atom","The skin controls the cell."),
 ("Electrons move around the {nucleus}.","center of a cell or an atom","Electrons move around the tail."),
 ("The scientist looked at the {nucleus} under the microscope.","center of a cell or an atom","The scientist looked at the skin under the microscope.")]),
]
build(W,'scripts/packBatch67.json')
