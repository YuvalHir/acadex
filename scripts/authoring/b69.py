import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("mortgage","loan for buying a house","משכנתא","a loan of money from a bank that you use to buy a house",["gift","salary"],[
 ("They took out a {mortgage}.","loan for buying a house","They took out a gift."),
 ("The {mortgage} is almost paid.","loan for buying a house","The salary is almost paid."),
 ("We pay the {mortgage} every month.","loan for buying a house","We pay the gift every month.")]),
("accent","way of speaking that shows where you are from","מבטא","the way a person pronounces words, which shows where they are from",["habit","costume"],[
 ("She has a French {accent}.","way of speaking that shows where you are from","She has a French habit."),
 ("I like his {accent}.","way of speaking that shows where you are from","I like his costume."),
 ("I could not understand her {accent}.","way of speaking that shows where you are from","I could not understand her habit.")]),
("acid","sour substance that can burn","חומצה","a sour substance that can burn things",["honey","sugar"],[
 ("Lemon juice contains {acid}.","sour substance that can burn","Lemon juice contains honey."),
 ("The {acid} burned a hole in the cloth.","sour substance that can burn","The honey burned a hole in the cloth."),
 ("Wear gloves when you touch the {acid}.","sour substance that can burn","Wear gloves when you touch the sugar.")]),
("antibody","protein the body makes to fight germs","נוגדן","a protein that the body makes to fight germs",["germ","bone"],[
 ("The blood test found the {antibody}.","protein the body makes to fight germs","The blood test found the germ."),
 ("Each {antibody} fights one kind of germ.","protein the body makes to fight germs","Each bone fights one kind of germ."),
 ("The vaccine helps the body produce the {antibody}.","protein the body makes to fight germs","The vaccine helps the body produce the bone.")]),
("conference","big meeting of experts","כנס","a big meeting where experts talk about a subject",["holiday","lunch"],[
 ("She spoke at a {conference} in Paris.","big meeting of experts","She spoke at a holiday in Paris."),
 ("The {conference} lasts three days.","big meeting of experts","The holiday lasts three days."),
 ("He flew to the {conference}.","big meeting of experts","He flew to the lunch.")]),
("nitrogen","gas that makes up most of the air","חנקן","the gas that makes up most of the air",["smoke","steam"],[
 ("Air is mostly {nitrogen}.","gas that makes up most of the air","Air is mostly smoke."),
 ("Plants need {nitrogen} to grow.","gas that makes up most of the air","Plants need steam to grow."),
 ("The tank is full of {nitrogen}.","gas that makes up most of the air","The tank is full of smoke.")]),
("marrow","soft tissue inside bones","מח עצם","the soft tissue inside bones where blood cells are made",["shell","skin"],[
 ("The doctor tested the {marrow}.","soft tissue inside bones","The doctor tested the shell."),
 ("Blood cells grow in the {marrow}.","soft tissue inside bones","Blood cells grow in the skin."),
 ("The donor gave her {marrow}.","soft tissue inside bones","The donor gave her skin.")]),
("quotation","sentence taken from someone else's words","ציטוט","words that you repeat exactly from what someone else said or wrote",["picture","title"],[
 ("The essay opens with a {quotation}.","sentence taken from someone else's words","The essay opens with a picture."),
 ("She read a {quotation} from the poem.","sentence taken from someone else's words","She read a title from the poem."),
 ("He added a {quotation} to the speech.","sentence taken from someone else's words","He added a picture to the speech.")]),
("wavelength","distance between two wave tops","אורך גל","the distance between the tops of two waves that follow each other",["volume","price"],[
 ("Red light has a long {wavelength}.","distance between two wave tops","Red light has a long price."),
 ("The {wavelength} is measured in meters.","distance between two wave tops","The volume is measured in meters."),
 ("Scientists measured the {wavelength}.","distance between two wave tops","Scientists measured the price.")]),
("sneeze","sudden loud breath out through the nose","התעטשות","a sudden loud breath that comes out through the nose",["whistle","smile"],[
 ("I felt a {sneeze} coming.","sudden loud breath out through the nose","I felt a whistle coming."),
 ("His {sneeze} woke the baby.","sudden loud breath out through the nose","His whistle woke the baby."),
 ("She tried to stop the {sneeze}.","sudden loud breath out through the nose","She tried to stop the smile.")]),
]
build(W,'scripts/packBatch69.json')
