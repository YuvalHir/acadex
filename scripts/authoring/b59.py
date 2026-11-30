import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("ceremony","formal event for a special occasion","טקס","a formal public event for a special occasion",["lesson","meal"],[
 ("The {ceremony} began at noon.","formal event for a special occasion","The lesson began at noon."),
 ("We watched the {ceremony} on TV.","formal event for a special occasion","We watched the meal on TV."),
 ("She cried during the {ceremony}.","formal event for a special occasion","She cried during the lesson.")]),
("platform","raised place where people wait for a train","רציף","a raised place beside the tracks where people wait for a train",["ticket","bridge"],[
 ("The train stopped at the {platform}.","raised place where people wait for a train","The train stopped at the ticket."),
 ("We waited on the {platform}.","raised place where people wait for a train","We waited on the ticket."),
 ("The {platform} was crowded.","raised place where people wait for a train","The bridge was crowded.")]),
("journal","notebook where you write about your days","יומן","a notebook where you write about what happens each day",["menu","map"],[
 ("She writes in her {journal} every night.","notebook where you write about your days","She writes in her menu every night."),
 ("He kept a {journal} during the trip.","notebook where you write about your days","He kept a map during the trip."),
 ("I lost my {journal}.","notebook where you write about your days","I lost my menu.")]),
("resort","holiday place with hotels and pools","אתר נופש","a place where people go on holiday, with hotels and things to do",["prison","factory"],[
 ("We stayed at a {resort} by the sea.","holiday place with hotels and pools","We stayed at a prison by the sea."),
 ("The {resort} has three pools.","holiday place with hotels and pools","The factory has three pools."),
 ("They went swimming at the {resort}.","holiday place with hotels and pools","They went swimming at the prison.")]),
("catalog","book listing things for sale","קטלוג","a book or list that shows the things you can buy",["receipt","diary"],[
 ("I ordered the shirt from the {catalog}.","book listing things for sale","I ordered the shirt from the receipt."),
 ("She looked through the {catalog}.","book listing things for sale","She looked through the diary."),
 ("The {catalog} arrived in the mail.","book listing things for sale","The receipt arrived in the mail.")]),
("species","kind of animal or plant","מין","a kind of animal or plant that can have babies together",["farm","forest"],[
 ("This {species} lives only in Australia.","kind of animal or plant","This farm lives only in Australia."),
 ("Scientists found a new {species}.","kind of animal or plant","Scientists found a new farm."),
 ("The panda is an endangered {species}.","kind of animal or plant","The panda is an endangered forest.")]),
("comedy","funny movie or play","קומדיה","a funny movie, play or show that makes people laugh",["tragedy","documentary"],[
 ("We watched a {comedy} last night.","funny movie or play","We watched a tragedy last night."),
 ("The {comedy} made everyone laugh.","funny movie or play","The tragedy made everyone laugh."),
 ("He wrote a {comedy} for the theater.","funny movie or play","He wrote a documentary for the theater.")]),
("fiction","stories that are made up","בדיון","stories about people and events that are not real",["news","history"],[
 ("She likes to read {fiction}.","stories that are made up","She likes to read news."),
 ("The library has a section for {fiction}.","stories that are made up","The library has a section for history."),
 ("Children enjoy reading {fiction}.","stories that are made up","Children enjoy reading news.")]),
("gear","equipment for an activity","ציוד","the equipment that you need for an activity",["food","music"],[
 ("He packed all his {gear} in the car.","equipment for an activity","He packed all his food in the car."),
 ("The {gear} is heavy.","equipment for an activity","The music is heavy."),
 ("She bought new {gear} for the trip.","equipment for an activity","She bought new food for the trip.")]),
]
build(W,'scripts/packBatch59.json')
