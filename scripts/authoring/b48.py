import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("excitement","strong happy feeling about something good","התרגשות","a strong happy feeling when something good is happening or will happen",["boredom","fear"],[
 ("The children screamed with {excitement}.","strong happy feeling","The children screamed with boredom."),
 ("She could not hide her {excitement}.","strong happy feeling","She could not hide her boredom."),
 ("Everyone felt {excitement} before the game.","strong happy feeling","Everyone felt boredom before the game.")]),
("darkness","lack of light","חושך","the state of having no light",["brightness","noise"],[
 ("We sat in {darkness} during the storm.","a lack of light","We sat in brightness during the storm."),
 ("The cat can see in {darkness}.","a lack of light","The cat can see in brightness."),
 ("She was afraid of the {darkness}.","lack of light","She was afraid of the brightness.")]),
("friendship","close and warm relationship between friends","ידידות","a close and warm relationship between friends",["rivalry","distance"],[
 ("Their {friendship} lasted fifty years.","relationship between friends","Their rivalry lasted fifty years."),
 ("I value your {friendship}.","relationship as friends","I value your rivalry."),
 ("A strong {friendship} grew between them.","relationship between friends","A strong rivalry grew between them.")]),
("weakness","lack of strength","חולשה","the state of not being strong",["strength","courage"],[
 ("He felt {weakness} in his legs.","a lack of strength","He felt strength in his legs."),
 ("Illness caused {weakness}.","a lack of strength","Illness caused strength."),
 ("{Weakness} made it hard to stand.","Lack of strength","Strength made it hard to stand.")]),
("arrival","act of coming to a place","הגעה","the act of coming to a place",["departure","delay"],[
 ("We waited for the {arrival} of the train.","coming","We waited for the departure of the train."),
 ("Her {arrival} surprised everyone.","coming","Her departure surprised everyone."),
 ("The {arrival} of spring made us happy.","coming","The departure of spring made us happy.")]),
("discovery","act of finding something new","תגלית","finding something new for the first time",["loss","mistake"],[
 ("Everyone talked about the {discovery}.","finding of something new","Everyone talked about the loss."),
 ("It was an important {discovery}.","finding of something new","It was an important loss."),
 ("Scientists announced a new {discovery}.","finding of something new","Scientists announced a new loss.")]),
("celebration","party for a special event","חגיגה","a party or special event to mark something good",["funeral","lesson"],[
 ("We planned a big {celebration}.","party for a special event","We planned a big funeral."),
 ("The {celebration} lasted all night.","party for a special event","The funeral lasted all night."),
 ("There was a {celebration} in the street.","party for a special event","There was a funeral in the street.")]),
("exam","test of what you know","בחינה","a test of what you know",["lesson","party"],[
 ("She studied hard for the {exam}.","test of what you know","She studied hard for the party."),
 ("The {exam} was very difficult.","test of what you know","The party was very difficult."),
 ("He passed the final {exam}.","test of what you know","He passed the final party.")]),
("survival","staying alive","הישרדות","the state of staying alive in a hard situation",["death","rescue"],[
 ("Water is important for {survival}.","staying alive","Water is important for death."),
 ("Animals fight for {survival}.","staying alive","Animals fight for death."),
 ("Their {survival} was a miracle.","staying alive","Their death was a miracle.")]),
]
build(W,'scripts/packBatch48.json')
