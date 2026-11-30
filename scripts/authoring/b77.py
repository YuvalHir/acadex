import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("terrorist","person who uses violence to frighten people","מחבל","a person who uses violence to frighten people for a political reason",["teacher","neighbor"],[
 ("The police arrested the {terrorist}.","person who uses violence to frighten people","The police arrested the teacher."),
 ("A {terrorist} planted the bomb.","person who uses violence to frighten people","A neighbor planted the bomb."),
 ("The {terrorist} was caught at the airport.","person who uses violence to frighten people","The neighbor was caught at the airport.")]),
("symbol","sign that stands for an idea","סמל","a sign, shape or object that stands for an idea",["echo","shadow"],[
 ("The dove is a {symbol} of peace.","sign that stands for an idea","The dove is a shadow of peace."),
 ("What does this {symbol} mean?","sign that stands for an idea","What does this echo mean?"),
 ("The {symbol} is on the flag.","sign that stands for an idea","The echo is on the flag.")]),
("designer","person who plans how things will look","מעצב","a person whose job is to plan how things will look",["plumber","pilot"],[
 ("The {designer} drew the dress.","person who plans how things will look","The plumber drew the dress."),
 ("She works as a {designer}.","person who plans how things will look","She works as a pilot."),
 ("The {designer} chose bright colors.","person who plans how things will look","The plumber chose bright colors.")]),
("wealth","large amount of money and property","עושר","a large amount of money and things that you own",["hunger","noise"],[
 ("The {wealth} of the family grew.","large amount of money and property","The hunger of the family grew."),
 ("Health is more important than {wealth}.","large amount of money and property","Health is more important than noise."),
 ("They spent their {wealth} on a castle.","large amount of money and property","They spent their noise on a castle.")]),
("competitor","person who tries to win against others","מתחרה","a person or team that tries to win against others",["judge","referee"],[
 ("She beat every {competitor}.","person who tries to win against others","She beat every judge."),
 ("The {competitor} crossed the line first.","person who tries to win against others","The referee crossed the line first."),
 ("He thanked the {competitor} after the race.","person who tries to win against others","He thanked the judge after the race.")]),
("infection","illness caused by germs","זיהום","an illness that is caused by germs",["accident","blanket"],[
 ("The wound got an {infection}.","illness caused by germs","The wound got an accident."),
 ("She took medicine for the {infection}.","illness caused by germs","She took medicine for the blanket."),
 ("The {infection} spread quickly.","illness caused by germs","The blanket spread quickly.")]),
("sponsor","company that pays for an event","נותן חסות","a person or company that pays for an event or a team",["spectator","cook"],[
 ("The {sponsor} paid for the race.","company that pays for an event","The spectator paid for the race."),
 ("Our main {sponsor} is a bank.","company that pays for an event","Our main cook is a bank."),
 ("We thanked the {sponsor}.","company that pays for an event","We thanked the cook.")]),
("dealer","person who buys and sells goods","סוחר","a person whose job is to buy and sell goods",["guest","baker"],[
 ("He sold his painting to a {dealer}.","person who buys and sells goods","He sold his painting to a baker."),
 ("The {dealer} offered a fair price.","person who buys and sells goods","The guest offered a fair price."),
 ("She became a {dealer} in old coins.","person who buys and sells goods","She became a baker in old coins.")]),
("burden","heavy load that is hard to carry","נטל","a heavy load or a worry that is hard to carry",["pillow","reward"],[
 ("He carried the {burden} up the hill.","heavy load that is hard to carry","He carried the pillow up the hill."),
 ("The debt became a {burden}.","heavy load that is hard to carry","The debt became a reward."),
 ("She did not want to be a {burden}.","heavy load that is hard to carry","She did not want to be a pillow.")]),
("philosophy","study of big questions about life","פילוסופיה","the study of big questions about life, truth and knowledge",["gardening","soccer"],[
 ("He studies {philosophy} at university.","study of big questions about life","He studies soccer at university."),
 ("She likes to read {philosophy}.","study of big questions about life","She likes to read gardening."),
 ("The class discussed Greek {philosophy}.","study of big questions about life","The class discussed Greek soccer.")]),
("breed","kind of dog or other animal","גזע","a particular kind of dog, cow or other animal",["color","owner"],[
 ("What {breed} is your dog?","kind of dog or other animal","What color is your dog?"),
 ("This {breed} has long ears.","kind of dog or other animal","This owner has long ears."),
 ("She chose a small {breed}.","kind of dog or other animal","She chose a small owner.")]),
]
build(W,'scripts/packBatch77.json')
