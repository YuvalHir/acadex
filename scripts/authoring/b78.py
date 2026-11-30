import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("routine","usual way of doing things every day","שגרה","the usual way that you do things every day",["surprise","accident"],[
 ("He broke his {routine}.","usual way of doing things every day","He broke his surprise."),
 ("Exercise is part of her {routine}.","usual way of doing things every day","Exercise is part of her accident."),
 ("The new job changed his {routine}.","usual way of doing things every day","The new job changed his surprise.")]),
("summary","short version with the main points","סיכום","a short version of something that gives only the main points",["headline","question"],[
 ("Write a {summary} of the story.","short version with the main points","Write a headline of the story."),
 ("She read a {summary} of the book.","short version with the main points","She read a question of the book."),
 ("The {summary} is only one page.","short version with the main points","The headline is only one page.")]),
("buyer","person who is buying something","קונה","a person who buys something",["thief","guard"],[
 ("The {buyer} paid in cash.","person who is buying something","The thief paid in cash."),
 ("We found a {buyer} for our house.","person who is buying something","We found a guard for our house."),
 ("The {buyer} asked for a discount.","person who is buying something","The guard asked for a discount.")]),
("league","group of teams that play each other","ליגה","a group of sports teams that play against each other",["stadium","whistle"],[
 ("Our team won the {league}.","group of teams that play each other","Our team won the stadium."),
 ("She plays in a local {league}.","group of teams that play each other","She plays in a local stadium."),
 ("The {league} has twelve teams.","group of teams that play each other","The whistle has twelve teams.")]),
("barrier","fence or wall that blocks the way","מחסום","a fence, wall or other thing that blocks the way",["ladder","bridge"],[
 ("The police put up a {barrier}.","fence or wall that blocks the way","The police put up a ladder."),
 ("The car crashed into the {barrier}.","fence or wall that blocks the way","The car crashed into the bridge."),
 ("A {barrier} stopped the crowd.","fence or wall that blocks the way","A ladder stopped the crowd.")]),
("permission","approval","רשות","the act of allowing someone to do something",["mistake","gift"],[
 ("You need my {permission}.","approval","You need my mistake."),
 ("She asked for {permission} to leave early.","approval","She asked for gift to leave early."),
 ("He got {permission} from his parents.","approval","He got mistake from his parents.")]),
("deposit","payment into a bank account","הפקדה","money that you put into a bank account",["bill","tax"],[
 ("He made a {deposit} at the bank.","payment into a bank account","He made a bill at the bank."),
 ("The {deposit} reached her account.","payment into a bank account","The tax reached her account."),
 ("She checked the {deposit} on her phone.","payment into a bank account","She checked the bill on her phone.")]),
("anxiety","strong worry","חרדה","a strong feeling of worry or fear",["joy","hunger"],[
 ("She felt {anxiety} before the exam.","strong worry","She felt joy before the exam."),
 ("His {anxiety} kept him awake.","strong worry","His hunger kept him awake."),
 ("Music can reduce {anxiety}.","strong worry","Music can reduce hunger.")]),
("custom","tradition that a group follows","מנהג","a tradition that people in a place or group follow",["machine","coin"],[
 ("It is a {custom} to remove your shoes.","tradition that a group follows","It is a machine to remove your shoes."),
 ("This {custom} began long ago.","tradition that a group follows","This coin began long ago."),
 ("Each country has its own {custom}.","tradition that a group follows","Each country has its own coin.")]),
("privilege","special right that few people have","זכות יתר","a special right or advantage that only some people have",["chore","insult"],[
 ("Voting is a {privilege}.","special right that few people have","Voting is a chore."),
 ("He enjoyed the {privilege} of meeting the king.","special right that few people have","He enjoyed the insult of meeting the king."),
 ("Wealth gave her every {privilege}.","special right that few people have","Wealth gave her every chore.")]),
("margin","empty space at the edge of a page","שוליים","the empty space at the edge of a page",["title","photo"],[
 ("He wrote a note in the {margin}.","empty space at the edge of a page","He wrote a note in the title."),
 ("Leave a wide {margin} on the page.","empty space at the edge of a page","Leave a wide title on the page."),
 ("The {margin} is two centimeters.","empty space at the edge of a page","The photo is two centimeters.")]),
]
build(W,'scripts/packBatch78.json')
