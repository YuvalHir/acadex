import sys;sys.path.insert(0,'/tmp')
from mk2 import build
W=[
("wise","able to make good choices because of experience","חכם","having good judgment because of experience",["foolish","silly"],[
 ("My grandfather is very {wise}.","sensible","My grandfather is very foolish."),
 ("That was a {wise} choice.","good and sensible","That was a foolish choice."),
 ("She gave me {wise} advice.","sensible","She gave me foolish advice.")]),
("strict","very firm about rules","קפדן","very firm about rules and behavior",["relaxed","gentle"],[
 ("Our teacher is very {strict}.","firm about rules","Our teacher is very relaxed."),
 ("His parents are {strict} about homework.","very firm","His parents are relaxed about homework."),
 ("The school has {strict} rules.","very firm","The school has relaxed rules.")]),
("ashamed","feeling bad about something you did","מתבייש","feeling bad because you did something wrong",["proud","happy"],[
 ("He felt {ashamed} about his behavior.","full of shame","He felt proud about his behavior."),
 ("She was {ashamed} after she lied.","full of shame","She was proud after she lied."),
 ("She looked {ashamed}.","full of shame","She looked proud.")]),
("fortunate","having good luck","בר מזל","having good luck",["unlucky","sad"],[
 ("We are {fortunate} to have a good teacher.","lucky","We are unlucky to have a good teacher."),
 ("He was {fortunate} to find a job.","lucky","He was unlucky to find a job."),
 ("She is {fortunate} to be alive.","lucky","She is unlucky to be alive.")]),
("spin","turn around quickly","להסתובב","to turn around and around quickly",["stop","freeze"],[
 ("The wheel began to {spin}.","turn around quickly","The wheel began to stop."),
 ("The dancer started to {spin}.","turn around quickly","The dancer started to freeze."),
 ("Watch the top {spin}.","turn around quickly","Watch the top stop.")]),
("scream","shout in a very loud high voice","לצרוח","to shout in a loud, high voice",["whisper","hum"],[
 ("She began to {scream} when she saw the mouse.","shout in a loud high voice","She began to whisper when she saw the mouse."),
 ("Do not {scream} at the baby.","shout in a loud high voice","Do not whisper at the baby."),
 ("I heard someone {scream} outside.","shout in a loud high voice","I heard someone whisper outside.")]),
("chat","talk in a friendly way","לשוחח","to talk in a friendly and relaxed way",["argue","shout"],[
 ("We like to {chat} over coffee.","talk in a friendly way","We like to argue over coffee."),
 ("They stopped to {chat} in the street.","talk in a friendly way","They stopped to argue in the street."),
 ("Can we {chat} for a minute?","talk in a friendly way","Can we argue for a minute?")]),
("pray","speak to God","להתפלל","to speak to God",["sing","dance"],[
 ("They {pray} every morning.","speak to God","They sing every morning."),
 ("She went to the church to {pray}.","speak to God","She went to the church to dance."),
 ("We will {pray} for rain.","speak to God","We will dance for rain.")]),
("dust","dry dirt in tiny pieces","אבק","very small pieces of dry dirt that lie on things",["mud","snow"],[
 ("The shelf was covered in {dust}.","tiny pieces of dry dirt","The shelf was covered in mud."),
 ("The wind blew {dust} into my eyes.","tiny pieces of dry dirt","The wind blew mud into my eyes."),
 ("He wiped the {dust} off the table.","tiny pieces of dry dirt","He wiped the mud off the table.")]),
("salt","white powder that makes food taste better","מלח","a white powder that you add to food to give it taste",["sugar","pepper"],[
 ("Please pass the {salt}.","white powder that makes food taste better","Please pass the sugar."),
 ("This soup needs more {salt}.","white powder that makes food taste better","This soup needs more sugar."),
 ("The sea is full of {salt}.","white powder that makes food taste better","The sea is full of sugar.")]),
("cream","thick white liquid from milk","שמנת","the thick, soft, white part of milk",["butter","juice"],[
 ("She put {cream} in her coffee.","thick white liquid from milk","She put juice in her coffee."),
 ("We had strawberries and {cream}.","thick white liquid from milk","We had strawberries and juice."),
 ("The cake is covered with {cream}.","thick white liquid from milk","The cake is covered with juice.")]),

]
build(W,'scripts/packBatch39.json')
