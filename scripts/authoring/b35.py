import sys;sys.path.insert(0,'/tmp')
from mk2 import build
W=[
("frequent","happening often","תכוף","happening again and again, often",["rare","sudden"],[
 ("He makes {frequent} visits to his grandmother.","repeated","He makes rare visits to his grandmother."),
 ("Rain is {frequent} in winter.","happening often","Rain is rare in winter."),
 ("We had {frequent} problems with the old bus.","repeated","We had no problems with the old bus.")]),
("remote","far away","מרוחק","far away from other places or people",["crowded","nearby"],[
 ("They live in a {remote} village.","far-away","They live in a crowded village."),
 ("The island is very {remote}.","far from everything","The island is very close."),
 ("She found a {remote} cabin in the mountains.","faraway","She found a nearby cabin in the mountains.")]),
("mutual","shared by both","הדדי","felt or done by two people toward each other",["private","one-sided"],[
 ("Their love is {mutual}.","shared by both","Their love is one-sided."),
 ("We have a {mutual} friend.","shared","We have a private friend."),
 ("The feeling is {mutual}.","shared by both of us","The feeling is hidden.")]),
("barely","only just","בקושי","only just; almost not at all",["easily","fully"],[
 ("I could {barely} hear him.","only just","I could easily hear him."),
 ("She {barely} passed the test.","only just","She easily passed the test."),
 ("They {barely} had enough food.","only just","They fully had enough food.")]),
("firmly","very strongly","בתקיפות","in a strong and steady way",["gently","weakly"],[
 ("She held the rope {firmly}.","very tightly","She held the rope weakly."),
 ("He {firmly} refused to leave.","very strongly","He weakly refused to leave."),
 ("Push the door {firmly}.","with strong pressure","Push the door gently.")]),
("quietly","without noise","בשקט","in a way that makes little or no noise",["loudly","angrily"],[
 ("She {quietly} closed the door.","very softly","She loudly closed the door."),
 ("They spoke {quietly}.","in soft voices","They spoke loudly."),
 ("The cat walked {quietly} across the room.","without a sound","The cat walked loudly across the room.")]),
("roughly","about","בערך","not exactly; about",["exactly","never"],[
 ("It costs {roughly} ten dollars.","about","It costs exactly ten dollars."),
 ("There were {roughly} fifty people.","about","There were exactly fifty people."),
 ("The trip takes {roughly} two hours.","about","The trip takes exactly two hours.")]),
("violent","using hurting force","אלים","using physical force to hurt people or things",["gentle","peaceful"],[
 ("The movie was too {violent} for children.","full of fighting","The movie was too gentle for children."),
 ("A {violent} storm hit the coast.","very strong and destructive","A gentle storm hit the coast."),
 ("He became {violent} when he was angry.","ready to hurt people","He became peaceful when he was angry.")]),
("impressive","very good","מרשים","causing admiration because it is very good",["boring","poor"],[
 ("Her speech was {impressive}.","very good","Her speech was boring."),
 ("That is an {impressive} result.","excellent","That is a poor result."),
 ("The castle looked {impressive}.","very grand","The castle looked dull.")]),
("modify","change a little","לשנות","to change something a little",["destroy","keep"],[
 ("We had to {modify} the plan.","make small changes to","We had to destroy the plan."),
 ("He wants to {modify} his car.","make small changes to","He wants to keep his car."),
 ("You can {modify} the recipe.","make small changes to","You can ignore the recipe.")]),
("assign","give as a task","להקצות","to give someone a job or task",["take","refuse"],[
 ("The teacher will {assign} homework.","give out","The teacher will cancel homework."),
 ("They {assign} a guard to each door.","send","They remove a guard from each door."),
 ("Who will {assign} the roles?","hand out","Who will refuse the roles?")]),
("sail","travel by boat","להפליג","to travel on water in a boat",["drive","fly"],[
 ("They will {sail} across the sea.","travel by boat","They will drive across the sea."),
 ("We like to {sail} on weekends.","travel by boat","We like to fly on weekends."),
 ("The ship will {sail} at noon.","leave by water","The ship will land at noon.")]),

]
build(W,'scripts/packBatch35.json')
