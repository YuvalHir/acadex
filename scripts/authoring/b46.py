import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("forever","for all time","לנצח","for all time, without ever ending",["briefly","yesterday"],[
 ("I will love you {forever}.","for all time","I will love you briefly."),
 ("The ice will not last {forever}.","for all time","The ice will not last briefly."),
 ("He wants to live {forever}.","for all time","He wants to live briefly.")]),
("greatly","very much","מאוד","very much; to a large degree",["slightly","barely"],[
 ("We {greatly} enjoyed the trip.","very much","We slightly enjoyed the trip."),
 ("Prices have {greatly} increased.","very much","Prices have slightly increased."),
 ("She was {greatly} surprised.","very much","She was slightly surprised.")]),
("surprisingly","unexpectedly","באופן מפתיע","in a way that you did not expect",["predictably","never"],[
 ("The test was {surprisingly} easy.","unexpectedly","The test was predictably easy."),
 ("She was {surprisingly} calm.","unexpectedly","She was predictably calm."),
 ("The soup tasted {surprisingly} good.","unexpectedly","The soup tasted predictably good.")]),
("successfully","without failing","בהצלחה","in a way that reaches the goal",["badly","poorly"],[
 ("She finished the race {successfully}.","without failing","She finished the race badly."),
 ("The doctors treated him {successfully}.","without failing","The doctors treated him poorly."),
 ("They launched the rocket {successfully}.","without failing","They launched the rocket badly.")]),
("reasonably","fairly","סביר","to a fair degree",["extremely","never"],[
 ("The hotel was {reasonably} cheap.","fairly","The hotel was extremely cheap."),
 ("He speaks English {reasonably} well.","fairly","He speaks English extremely well."),
 ("The room is {reasonably} clean.","fairly","The room is extremely clean.")]),
("dramatically","very quickly and by a large amount","באופן דרמטי","in a sudden and very large way",["slightly","slowly"],[
 ("Prices rose {dramatically}.","very quickly and by a large amount","Prices rose slightly."),
 ("The weather changed {dramatically}.","very quickly and by a large amount","The weather changed slightly."),
 ("Sales fell {dramatically}.","very quickly and by a large amount","Sales fell slowly.")]),
("presumably","most likely","ככל הנראה","as you would expect, without being sure",["certainly","never"],[
 ("He is {presumably} at home.","most likely","He is never at home."),
 ("She is {presumably} tired after the trip.","most likely","She is never tired after the trip."),
 ("The shop is {presumably} closed.","most likely","The shop is never closed.")]),
("gallery","room where art is shown","גלריה","a room or building where art is shown",["kitchen","garage"],[
 ("We visited a {gallery} in Paris.","room where art is shown","We visited a kitchen in Paris."),
 ("The {gallery} is open on Sundays.","room where art is shown","The kitchen is open on Sundays."),
 ("Her paintings hang in a {gallery}.","room where art is shown","Her paintings hang in a garage.")]),
("lecture","long talk given to a class","הרצאה","a long talk that a teacher gives to a class",["exam","party"],[
 ("The professor gave a {lecture} on space.","long talk","The professor gave an exam on space."),
 ("I fell asleep during the {lecture}.","long talk","I fell asleep during the party."),
 ("The {lecture} lasted two hours.","long talk","The party lasted two hours.")]),
("tune","melody","מנגינה","a short pattern of notes that is easy to remember",["noise","word"],[
 ("She hummed a happy {tune}.","melody","She hummed a happy noise."),
 ("I cannot get that {tune} out of my head.","melody","I cannot get that noise out of my head."),
 ("He played a simple {tune} on the flute.","melody","He played a simple noise on the flute.")]),
("tournament","contest with many games to find a winner","טורניר","a contest in which many players or teams play to find a winner",["lesson","journey"],[
 ("Our team won the {tournament}.","contest with many games","Our team won the lesson."),
 ("The chess {tournament} starts tomorrow.","contest with many games","The chess lesson starts tomorrow."),
 ("She played well in the {tournament}.","contest with many games","She played well in the journey.")]),
("shade","cool area out of the sun","צל","a cool area where the sun does not reach",["sunshine","heat"],[
 ("We sat in the {shade} under a tree.","cool area out of the sun","We sat in the sunshine under a tree."),
 ("It is hot, so let's find some {shade}.","cool area out of the sun","It is hot, so let's find some sunshine."),
 ("The dog slept in the {shade}.","cool area out of the sun","The dog slept in the sunshine.")]),
]
build(W,'scripts/packBatch46.json')
