import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("fin","flat part of a fish for swimming","סנפיר","the flat part on the body of a fish that helps it swim",["wing","leg"],[
 ("We saw a {fin} above the water.","flat part of a fish for swimming","We saw a wing above the water."),
 ("The fish hurt a {fin} on a rock.","flat part of a fish for swimming","The fish hurt a leg on a rock."),
 ("The diver touched the {fin} of the whale.","flat part of a fish for swimming","The diver touched the wing of the whale.")]),
("hip","body part where the leg meets the body","ירך","the part of the body where the leg joins the main body",["elbow","ankle"],[
 ("She fell and hurt her {hip}.","body part where the leg meets the body","She fell and hurt her elbow."),
 ("The doctor said his {hip} was broken.","body part where the leg meets the body","The doctor said his ankle was broken."),
 ("His {hip} hurts when he walks.","body part where the leg meets the body","His elbow hurts when he walks.")]),
("lever","bar used to lift heavy things","מנוף","a bar that you push or pull to lift or move something",["spoon","rope"],[
 ("He pulled the {lever} to start the machine.","bar used to lift heavy things","He pulled the spoon to start the machine."),
 ("She used a {lever} to lift the rock.","bar used to lift heavy things","She used a rope to lift the rock."),
 ("The {lever} was stuck.","bar used to lift heavy things","The spoon was stuck.")]),
("limb","arm or leg","גף","an arm or a leg of a person or animal",["head","finger"],[
 ("He broke his {limb} in the accident.","arm or leg","He broke his head in the accident."),
 ("The doctor fixed the {limb}.","arm or leg","The doctor fixed the finger."),
 ("The injured {limb} was in a cast.","arm or leg","The injured finger was in a cast.")]),
("loop","ring-shaped bend","לולאה","a shape made when a line or string curves around and crosses itself",["square","box"],[
 ("Make a {loop} with the string.","ring-shaped bend","Make a square with the string."),
 ("The road made a {loop} around the lake.","ring-shaped bend","The road made a square around the lake."),
 ("The {loop} came undone.","ring-shaped bend","The box came undone.")]),
("plug","thing that connects a machine to electricity","תקע","a thing with metal pins that connects a machine to electricity",["bulb","switch"],[
 ("Pull the {plug} out of the wall.","thing that connects a machine to electricity","Pull the bulb out of the wall."),
 ("She put the {plug} in the socket.","thing that connects a machine to electricity","She put the switch in the socket."),
 ("The {plug} fell out.","thing that connects a machine to electricity","The bulb fell out.")]),
("stripe","long narrow band of color","פס","a long narrow line of color on a surface",["dot","circle"],[
 ("He painted a {stripe} on the wall.","long narrow band of color","He painted a dot on the wall."),
 ("The {stripe} on the shirt is blue.","long narrow band of color","The dot on the shirt is blue."),
 ("The {stripe} runs down the middle of the road.","long narrow band of color","The circle runs down the middle of the road.")]),
("thread","thin string used for sewing","חוט","a thin string that you use to sew clothes",["nail","button"],[
 ("She needed a needle and {thread}.","thin string used for sewing","She needed a needle and button."),
 ("The {thread} broke.","thin string used for sewing","The button broke."),
 ("He pulled the {thread} out of the sleeve.","thin string used for sewing","He pulled the nail out of the sleeve.")]),
("tribe","group of people who live together in a traditional way","שבט","a group of people who live together and share the same customs",["army","school"],[
 ("The {tribe} lives in the forest.","group of people who live together in a traditional way","The army lives in the forest."),
 ("We learned about the {tribe}.","group of people who live together in a traditional way","We learned about the school."),
 ("The {tribe} has its own language.","group of people who live together in a traditional way","The school has its own language.")]),
("vein","tube that carries blood to the heart","וריד","a thin tube in the body that carries blood to the heart",["bone","muscle"],[
 ("The nurse found a {vein} in his arm.","tube that carries blood to the heart","The nurse found a bone in his arm."),
 ("Blood flows through the {vein}.","tube that carries blood to the heart","Blood flows through the muscle."),
 ("A {vein} was visible on her hand.","tube that carries blood to the heart","A bone was visible on her hand.")]),
("vowel","letter like a or e","תנועה","a letter such as a, e, i, o or u",["digit","comma"],[
 ("The word cat has one {vowel}.","letter like a or e","The word cat has one digit."),
 ("Every syllable needs a {vowel}.","letter like a or e","Every syllable needs a digit."),
 ("He circled each {vowel} in the word.","letter like a or e","He circled each comma in the word.")]),
("pump","machine that moves water or air","משאבה","a machine that moves water, air or another liquid or gas",["lamp","door"],[
 ("The {pump} brought water from the well.","machine that moves water or air","The lamp brought water from the well."),
 ("He used a {pump} to fill the tire.","machine that moves water or air","He used a lamp to fill the tire."),
 ("The {pump} broke down.","machine that moves water or air","The door broke down.")]),
("sink","basin for washing dishes","כיור","a large basin in a kitchen where you wash things",["oven","fridge"],[
 ("She washed the cups in the {sink}.","basin for washing dishes","She washed the cups in the oven."),
 ("The {sink} is full of dishes.","basin for washing dishes","The oven is full of dishes."),
 ("The water ran into the {sink}.","basin for washing dishes","The water ran into the fridge.")]),
]
build(W,'scripts/packBatch54.json')
