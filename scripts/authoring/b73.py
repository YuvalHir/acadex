import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("assignment","piece of work given by a teacher","משימה","a piece of work that a teacher gives to students",["lunch","vacation"],[
 ("The {assignment} is due on Monday.","piece of work given by a teacher","The lunch is due on Monday."),
 ("She finished the {assignment}.","piece of work given by a teacher","She finished the vacation."),
 ("He forgot his {assignment} at home.","piece of work given by a teacher","He forgot his lunch at home.")]),
("curriculum","list of subjects taught in a school","תכנית לימודים","all the subjects that a school teaches",["playground","canteen"],[
 ("The new {curriculum} includes coding.","list of subjects taught in a school","The new playground includes coding."),
 ("The school changed its {curriculum}.","list of subjects taught in a school","The school changed its canteen."),
 ("The {curriculum} is the same in every class.","list of subjects taught in a school","The playground is the same in every class.")]),
("exit","door for leaving a place","יציאה","a door or way out of a building or place",["wall","window"],[
 ("Use the nearest {exit}.","door for leaving a place","Use the nearest wall."),
 ("The {exit} was blocked.","door for leaving a place","The window was blocked."),
 ("We found the {exit} at the end of the hall.","door for leaving a place","We found the wall at the end of the hall.")]),
("illusion","false impression","אשליה","something that seems real or true but is not",["fact","proof"],[
 ("The mirrors give the {illusion} of more space.","false impression","The mirrors give the fact of more space."),
 ("The {illusion} fooled everyone.","false impression","The proof fooled everyone."),
 ("He lived in the {illusion} that he was safe.","false impression","He lived in the proof that he was safe.")]),
("irrigation","bringing water to fields","השקיה","the act of bringing water to fields so that crops can grow",["harvest","fence"],[
 ("Farmers depend on {irrigation}.","bringing water to fields","Farmers depend on harvest."),
 ("The desert needs {irrigation}.","bringing water to fields","The desert needs fence."),
 ("The farm uses {irrigation} from the river.","bringing water to fields","The farm uses harvest from the river.")]),
("seminar","small class where students discuss a topic","סמינר","a small class in which students discuss a topic with a teacher",["concert","party"],[
 ("She presented her work at the {seminar}.","small class where students discuss a topic","She presented her work at the concert."),
 ("The {seminar} meets on Thursdays.","small class where students discuss a topic","The party meets on Thursdays."),
 ("He joined a {seminar} on history.","small class where students discuss a topic","He joined a party on history.")]),
("thesis","long paper written for a university degree","תזה","a long piece of writing that a student does to get a university degree",["poem","contract"],[
 ("He is writing his {thesis}.","long paper written for a university degree","He is writing his poem."),
 ("The {thesis} has two hundred pages.","long paper written for a university degree","The contract has two hundred pages."),
 ("She defended her {thesis} last week.","long paper written for a university degree","She defended her poem last week.")]),
("trait","quality in a person's character","תכונה","a quality that is part of a person's character",["scar","tool"],[
 ("Honesty is a good {trait}.","quality in a person's character","Honesty is a good tool."),
 ("Her best {trait} is patience.","quality in a person's character","Her best scar is patience."),
 ("He gets this {trait} from his father.","quality in a person's character","He gets this scar from his father.")]),
("pathway","narrow path","שביל","a narrow path for walking",["roof","wall"],[
 ("We walked along the {pathway}.","narrow path","We walked along the wall."),
 ("A {pathway} leads to the lake.","narrow path","A roof leads to the lake."),
 ("The {pathway} was covered with snow.","narrow path","The roof was covered with snow.")]),
("wisdom","good judgment that comes from experience","חוכמה","good judgment that comes from age and experience",["wealth","speed"],[
 ("The old man shared his {wisdom}.","good judgment that comes from experience","The old man shared his wealth."),
 ("People respect his {wisdom}.","good judgment that comes from experience","People respect his speed."),
 ("Age brings {wisdom}.","good judgment that comes from experience","Age brings wealth.")]),
]
build(W,'scripts/packBatch73.json')
