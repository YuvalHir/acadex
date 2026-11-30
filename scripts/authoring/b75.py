import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("radiation","invisible energy that can harm","קרינה","invisible energy that comes from the sun, atoms or machines and can harm living things",["smell","noise"],[
 ("Too much {radiation} can cause cancer.","invisible energy that can harm","Too much smell can cause cancer."),
 ("The doctor protected him from the {radiation}.","invisible energy that can harm","The doctor protected him from the noise."),
 ("The {radiation} came from the sun.","invisible energy that can harm","The smell came from the sun.")]),
("solvent","liquid that dissolves other things","ממס","a liquid that can dissolve other substances",["fabric","brick"],[
 ("Water is a common {solvent}.","liquid that dissolves other things","Water is a common fabric."),
 ("The paint was cleaned with a {solvent}.","liquid that dissolves other things","The paint was cleaned with a brick."),
 ("The {solvent} removed the stain.","liquid that dissolves other things","The fabric removed the stain.")]),
("hierarchy","system with people ranked from high to low","היררכיה","a system in which people are ranked from the highest to the lowest",["circle","picnic"],[
 ("The army has a strict {hierarchy}.","system with people ranked from high to low","The army has a strict picnic."),
 ("The {hierarchy} puts the manager above the workers.","system with people ranked from high to low","The circle puts the manager above the workers."),
 ("He climbed the {hierarchy} quickly.","system with people ranked from high to low","He climbed the picnic quickly.")]),
("plural","form of a word meaning more than one","רבים","the form of a word that means more than one",["capital","comma"],[
 ("The {plural} of child is children.","form of a word meaning more than one","The capital of child is children."),
 ("Add s to make the {plural}.","form of a word meaning more than one","Add s to make the comma."),
 ("Is this word in the {plural}?","form of a word meaning more than one","Is this word in the capital?")]),
("syntax","rules for putting words in order","תחביר","the rules for putting words in order to make sentences",["ink","paper"],[
 ("She studies the {syntax} of Hebrew.","rules for putting words in order","She studies the ink of Hebrew."),
 ("The {syntax} of this sentence is wrong.","rules for putting words in order","The paper of this sentence is wrong."),
 ("The programmer made an error in the {syntax}.","rules for putting words in order","The programmer made an error in the ink.")]),
("motif","pattern or idea that repeats","מוטיב","a pattern or idea that is repeated in a work of art or music",["engine","lunch"],[
 ("The same {motif} appears in every painting.","pattern or idea that repeats","The same engine appears in every painting."),
 ("The artist used a {motif} on the curtains.","pattern or idea that repeats","The artist used a lunch on the curtains."),
 ("The {motif} returns at the end.","pattern or idea that repeats","The engine returns at the end.")]),
("cortex","outer layer of the brain","קליפת המוח","the outer layer of the brain, which controls thinking",["heart","wing"],[
 ("The {cortex} controls thinking.","outer layer of the brain","The heart controls thinking."),
 ("Doctors scanned the {cortex}.","outer layer of the brain","Doctors scanned the wing."),
 ("The {cortex} is folded.","outer layer of the brain","The wing is folded.")]),
("protocol","official set of steps to follow","פרוטוקול","an official set of rules or steps that people must follow",["bridge","shoe"],[
 ("Doctors follow the {protocol}.","official set of steps to follow","Doctors follow the bridge."),
 ("The {protocol} says to wash your hands.","official set of steps to follow","The shoe says to wash your hands."),
 ("The new {protocol} was tested.","official set of steps to follow","The new bridge was tested.")]),
("stimulus","thing that makes you react","גירוי","something that causes a person or animal to react",["trophy","blanket"],[
 ("A loud noise is a {stimulus}.","thing that makes you react","A loud noise is a trophy."),
 ("The animal reacted to the {stimulus}.","thing that makes you react","The animal reacted to the blanket."),
 ("The {stimulus} was too weak.","thing that makes you react","The blanket was too weak.")]),
("sin","wrong act against religion","חטא","an act that is wrong according to religion",["gift","trophy"],[
 ("Lying is a {sin}.","wrong act against religion","Lying is a gift."),
 ("He asked forgiveness for his {sin}.","wrong act against religion","He asked forgiveness for his gift."),
 ("The priest spoke about the {sin}.","wrong act against religion","The priest spoke about the trophy.")]),
]
build(W,'scripts/packBatch75.json')
