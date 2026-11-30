import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("supplier","business that sells goods to shops","ספק","a business that sells goods to shops or factories",["customer","doctor"],[
 ("The {supplier} delivers fruit every week.","business that sells goods to shops","The customer delivers fruit every week."),
 ("We changed our {supplier}.","business that sells goods to shops","We changed our doctor."),
 ("The {supplier} raised its prices.","business that sells goods to shops","The customer raised its prices.")]),
("prize","reward for winning","פרס","a reward that is given to the winner of a contest",["penalty","ticket"],[
 ("She won first {prize}.","reward for winning","She won first penalty."),
 ("The {prize} was a new bike.","reward for winning","The penalty was a new bike."),
 ("He received a {prize} for his story.","reward for winning","He received a ticket for his story.")]),
("peer","person of the same age","עמית","a person who is the same age or has the same position as you",["teacher","parent"],[
 ("He asked a {peer} for help.","person of the same age","He asked a teacher for help."),
 ("Her {peer} got the same grade.","person of the same age","Her teacher got the same grade."),
 ("Do not compare yourself with every {peer}.","person of the same age","Do not compare yourself with every parent.")]),
("retirement","life after finishing a career","פרישה","the time of life after a person stops working",["birthday","wedding"],[
 ("He enjoys his {retirement}.","life after finishing a career","He enjoys his birthday."),
 ("She plans her {retirement}.","life after finishing a career","She plans her wedding."),
 ("They look forward to {retirement}.","life after finishing a career","They look forward to wedding.")]),
("layer","flat covering over a surface","שכבה","a flat covering or level that lies over or under another",["corner","edge"],[
 ("A thin {layer} of snow covered the road.","flat covering over a surface","A thin corner of snow covered the road."),
 ("Peel off the top {layer}.","flat covering over a surface","Peel off the top corner."),
 ("Wear an extra {layer} today.","flat covering over a surface","Wear an extra edge today.")]),
("agenda","list of things to discuss","סדר יום","a list of the things to be discussed at a meeting",["invoice","souvenir"],[
 ("The {agenda} has five items.","list of things to discuss","The invoice has five items."),
 ("Please send the {agenda} before the meeting.","list of things to discuss","Please send the souvenir before the meeting."),
 ("Add this topic to the {agenda}.","list of things to discuss","Add this topic to the invoice.")]),
("edition","version of a book printed at one time","מהדורה","a version of a book or newspaper that is printed at one time",["page","author"],[
 ("I bought the first {edition}.","version of a book printed at one time","I bought the first page."),
 ("The new {edition} has color pictures.","version of a book printed at one time","The new author has color pictures."),
 ("This {edition} is sold out.","version of a book printed at one time","This author is sold out.")]),
("publication","book or magazine that is printed","פרסום","a book, magazine or paper that is printed and sold",["invention","sculpture"],[
 ("This {publication} comes out every month.","book or magazine that is printed","This invention comes out every month."),
 ("The library keeps every {publication}.","book or magazine that is printed","The library keeps every sculpture."),
 ("Her {publication} was reviewed by critics.","book or magazine that is printed","Her sculpture was reviewed by critics.")]),
("zone","area used for a special purpose","אזור","an area that is used for a special purpose",["sandwich","hat"],[
 ("Cars are not allowed in this {zone}.","area used for a special purpose","Cars are not allowed in this sandwich."),
 ("The {zone} near the border is dangerous.","area used for a special purpose","The hat near the border is dangerous."),
 ("The police closed the {zone}.","area used for a special purpose","The police closed the hat.")]),
("governor","leader of a state","מושל","the person who is the leader of a state or region",["farmer","tourist"],[
 ("The {governor} signed the law.","leader of a state","The farmer signed the law."),
 ("The people voted for the {governor}.","leader of a state","The people voted for the tourist."),
 ("The {governor} visited the town.","leader of a state","The tourist visited the town.")]),
("formula","rule written with letters and numbers","נוסחה","a rule in math or science that is written with letters and numbers",["song","map"],[
 ("Use the {formula} to find the area.","rule written with letters and numbers","Use the song to find the area."),
 ("The {formula} is easy to remember.","rule written with letters and numbers","The map is easy to remember."),
 ("She wrote the {formula} on the board.","rule written with letters and numbers","She wrote the song on the board.")]),
("disaster","very bad event that causes great damage","אסון","a very bad event, such as a flood, that causes great damage",["festival","picnic"],[
 ("The flood was a {disaster}.","very bad event that causes great damage","The flood was a festival."),
 ("The {disaster} destroyed the town.","very bad event that causes great damage","The festival destroyed the town."),
 ("Rescue teams arrived after the {disaster}.","very bad event that causes great damage","Rescue teams arrived after the picnic.")]),
]
build(W,'scripts/packBatch76.json')
