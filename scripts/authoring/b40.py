import sys;sys.path.insert(0,'/tmp')
from mk2 import build
W=[
("tail","part at the back of an animal's body","זנב","the part that sticks out at the back of an animal's body",["ear","paw"],[
 ("The dog wagged its {tail}.","part at the back of its body","The dog wagged its ear."),
 ("The cat has a long {tail}.","part at the back of its body","The cat has a long ear."),
 ("The monkey hung by its {tail}.","part at the back of its body","The monkey hung by its paw.")]),
("menu","list of food you can order","תפריט","a list of the food you can order in a restaurant",["receipt","recipe"],[
 ("The waiter brought us the {menu}.","list of food you can order","The waiter brought us the receipt."),
 ("I read the {menu} twice.","list of food you can order","I read the receipt twice."),
 ("There are many fish dishes on the {menu}.","list of food you can order","There are many fish dishes on the receipt.")]),
("hook","bent piece of metal for hanging things","וו","a bent piece of metal that you hang things on",["nail","needle"],[
 ("Hang your coat on the {hook}.","bent piece of metal for hanging things","Hang your coat on the needle."),
 ("The fish caught on the {hook}.","bent piece of metal for catching fish","The fish caught on the needle."),
 ("There is a {hook} behind the door.","bent piece of metal for hanging things","There is a needle behind the door.")]),
("slope","side of a hill that goes up or down","מדרון","the side of a hill that goes up or down",["valley","road"],[
 ("We walked up the steep {slope}.","side of a hill","We walked up the steep valley."),
 ("The children ran down the {slope}.","side of a hill","The children ran down the valley."),
 ("Snow covered the whole {slope}.","side of a hill","Snow covered the whole valley.")]),
("panic","sudden feeling of great fear","פאניקה","a sudden feeling of very strong fear",["calm","joy"],[
 ("There was {panic} in the crowd.","sudden strong fear","There was calm in the crowd."),
 ("She felt {panic} when she lost her bag.","sudden strong fear","She felt calm when she lost her bag."),
 ("Loud noises caused {panic}.","sudden strong fear","Loud noises caused calm.")]),
("tissue","soft thin paper for wiping your nose","ממחטת נייר","a piece of soft thin paper for wiping your nose",["towel","napkin"],[
 ("Can I have a {tissue}?","piece of soft thin paper for wiping your nose","Can I have a towel?"),
 ("She dried her tears with a {tissue}.","piece of soft thin paper for wiping your nose","She dried her tears with a towel."),
 ("There is a box of {tissue} on the desk.","soft thin paper for wiping your nose","There is a box of towel on the desk.")]),
("printer","machine that puts words on paper","מדפסת","a machine that prints words and pictures on paper",["scanner","keyboard"],[
 ("The {printer} is out of paper.","machine that puts words on paper","The scanner is out of paper."),
 ("I sent the file to the {printer}.","machine that puts words on paper","I sent the file to the scanner."),
 ("We need a new {printer} for the office.","machine that puts words on paper","We need a new scanner for the office.")]),
("tale","story, often an old one","סיפור","a story, often an old or made-up one",["map","song"],[
 ("Grandma told us a {tale} about a dragon.","story","Grandma told us a map about a dragon."),
 ("It is an old {tale} from Japan.","story","It is an old song from Japan."),
 ("The children loved the {tale}.","story","The children loved the song.")]),
("fancy","very fine and expensive-looking","מפואר","very fine and costly-looking",["plain","cheap"],[
 ("They ate at a {fancy} restaurant.","very fine and expensive-looking","They ate at a plain restaurant."),
 ("She wore a {fancy} dress to the wedding.","very fine and expensive-looking","She wore a plain dress to the wedding."),
 ("He lives in a {fancy} hotel.","very fine and expensive-looking","He lives in a cheap hotel.")]),
("wooden","made of wood","עשוי עץ","made of wood",["metal","plastic"],[
 ("He sat on a {wooden} chair.","wood","He sat on a metal chair."),
 ("The {wooden} bridge was old.","wood","The metal bridge was old."),
 ("She bought a {wooden} spoon.","wood","She bought a plastic spoon.")]),
("weekly","once every week","שבועי","happening once every week",["daily","yearly"],[
 ("We have a {weekly} meeting on Monday.","once-a-week","We have a daily meeting on Monday."),
 ("She reads a {weekly} magazine.","once-a-week","She reads a yearly magazine."),
 ("The team has a {weekly} practice.","once-a-week","The team has a yearly practice.")]),
("monthly","once every month","חודשי","happening once every month",["weekly","yearly"],[
 ("I pay a {monthly} fee for the gym.","once-a-month","I pay a yearly fee for the gym."),
 ("The club holds a {monthly} meeting.","once-a-month","The club holds a weekly meeting."),
 ("We get a {monthly} newsletter.","once-a-month","We get a yearly newsletter.")]),
("golden","made of gold or the color of gold","זהוב","made of gold or having the shiny yellow color of gold",["silver","pale"],[
 ("She wore a {golden} ring.","gold","She wore a silver ring."),
 ("The field was {golden} in the sun.","shiny yellow","The field was silver in the sun."),
 ("He won a {golden} medal.","gold","He won a silver medal.")]),

]
build(W,'scripts/packBatch40.json')
