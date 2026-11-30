import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("legend","old story passed down about a hero","אגדה","an old story, passed down for many years, about a hero or a strange event",["diary","menu"],[
 ("The villagers told us the {legend}.","old story passed down about a hero","The villagers told us the diary."),
 ("The {legend} says a giant lives in the cave.","old story passed down about a hero","The menu says a giant lives in the cave."),
 ("Children love to hear the {legend}.","old story passed down about a hero","Children love to hear the diary.")]),
("novice","person who just started learning","טירון","a person who has just started to learn something",["expert","master"],[
 ("He is a {novice} at chess.","person who just started learning","He is a master at chess."),
 ("She is still a {novice}.","person who just started learning","She is still an expert."),
 ("The {novice} made many mistakes.","person who just started learning","The expert made many mistakes.")]),
("pesticide","chemical that kills insects on crops","חומר הדברה","a chemical that farmers spray on plants to kill insects",["soap","water"],[
 ("The farmer sprayed the {pesticide}.","chemical that kills insects on crops","The farmer sprayed the soap."),
 ("Some {pesticide} is dangerous to bees.","chemical that kills insects on crops","Some soap is dangerous to bees."),
 ("Wash the fruit to remove the {pesticide}.","chemical that kills insects on crops","Wash the fruit to remove the water.")]),
("questionnaire","list of questions for people to answer","שאלון","a list of questions that many people are asked to answer",["poster","menu"],[
 ("Please fill out the {questionnaire}.","list of questions for people to answer","Please fill out the poster."),
 ("The {questionnaire} has twenty questions.","list of questions for people to answer","The menu has twenty questions."),
 ("We sent the {questionnaire} to every student.","list of questions for people to answer","We sent the poster to every student.")]),
("republic","country led by an elected president","רפובליקה","a country that is led by an elected president and not by a king",["village","island"],[
 ("France is a {republic}.","country led by an elected president","France is a village."),
 ("The {republic} holds an election every four years.","country led by an elected president","The island holds an election every four years."),
 ("The people of the {republic} chose a new leader.","country led by an elected president","The people of the village chose a new leader.")]),
("psychologist","person who studies how people think and feel","פסיכולוג","a person who studies the mind and how people think and feel",["dentist","baker"],[
 ("She sees a {psychologist} every week.","person who studies how people think and feel","She sees a dentist every week."),
 ("The {psychologist} asked about his dreams.","person who studies how people think and feel","The baker asked about his dreams."),
 ("He trained to become a {psychologist}.","person who studies how people think and feel","He trained to become a baker.")]),
("punishment","penalty for doing something wrong","עונש","something unpleasant that is done to a person who did something wrong",["reward","prize"],[
 ("The {punishment} was ten days without a phone.","penalty for doing something wrong","The reward was ten days without a phone."),
 ("He accepted the {punishment}.","penalty for doing something wrong","He accepted the prize."),
 ("The judge chose a harsh {punishment}.","penalty for doing something wrong","The judge chose a harsh reward.")]),
("vocabulary","set of words a person knows","אוצר מילים","all the words that a person knows or uses",["alphabet","handwriting"],[
 ("The teacher tested the {vocabulary}.","set of words a person knows","The teacher tested the alphabet."),
 ("The child has a large {vocabulary}.","set of words a person knows","The child has a large handwriting."),
 ("She learns new {vocabulary} every day.","set of words a person knows","She learns new alphabet every day.")]),
("theorem","math statement that has been proved","משפט","a statement in math that has been shown to be true by a proof",["recipe","song"],[
 ("The class learned the {theorem}.","math statement that has been proved","The class learned the recipe."),
 ("He proved the {theorem}.","math statement that has been proved","He proved the song."),
 ("The {theorem} is about triangles.","math statement that has been proved","The recipe is about triangles.")]),
("artifact","old object made by people","חפץ עתיק","an object made by people long ago, often found by scientists",["plant","cloud"],[
 ("The museum displays the {artifact}.","old object made by people","The museum displays the plant."),
 ("An archaeologist found an {artifact}.","old object made by people","An archaeologist found a plant."),
 ("The {artifact} is three thousand years old.","old object made by people","The cloud is three thousand years old.")]),
]
build(W,'scripts/packBatch72.json')
