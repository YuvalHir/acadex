import sys;sys.path.insert(0,'/tmp');sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
("molecule","tiny group of atoms joined together","מולקולה","a tiny group of atoms joined together, the smallest part of a substance",["planet","cell"],[
 ("Each {molecule} is too small to see.","tiny group of atoms joined together","Each planet is too small to see."),
 ("The {molecule} contains carbon.","tiny group of atoms joined together","The planet contains carbon."),
 ("Scientists drew the {molecule} on the board.","tiny group of atoms joined together","Scientists drew the cell on the board.")]),
("membrane","thin layer that covers or separates parts","קרום","a thin layer of tissue that covers or separates parts of a living thing",["wall","bone"],[
 ("A {membrane} surrounds the cell.","thin layer that covers or separates parts","A wall surrounds the cell."),
 ("The {membrane} lets water pass through.","thin layer that covers or separates parts","The bone lets water pass through."),
 ("The doctor examined the {membrane}.","thin layer that covers or separates parts","The doctor examined the bone.")]),
("enzyme","protein that speeds up changes in the body","אנזים","a protein made by the body that speeds up changes such as digestion",["mineral","germ"],[
 ("The {enzyme} in saliva breaks down food.","protein that speeds up changes in the body","The mineral in saliva breaks down food."),
 ("Each {enzyme} has a special job.","protein that speeds up changes in the body","Each germ has a special job."),
 ("This {enzyme} helps the body digest milk.","protein that speeds up changes in the body","This germ helps the body digest milk.")]),
("electron","tiny particle with a negative charge","אלקטרון","a tiny particle with a negative charge that moves around the center of an atom",["star","magnet"],[
 ("The {electron} moves around the nucleus.","tiny particle with a negative charge","The star moves around the nucleus."),
 ("Scientists found the {electron} in 1897.","tiny particle with a negative charge","Scientists found the magnet in 1897."),
 ("The {electron} is much smaller than the atom.","tiny particle with a negative charge","The star is much smaller than the atom.")]),
("proton","tiny particle with a positive charge","פרוטון","a tiny particle with a positive charge in the center of an atom",["planet","cell"],[
 ("The {proton} stays in the nucleus.","tiny particle with a positive charge","The planet stays in the nucleus."),
 ("Scientists measured the {proton}.","tiny particle with a positive charge","Scientists measured the cell."),
 ("The {proton} is heavier than the electron.","tiny particle with a positive charge","The cell is heavier than the electron.")]),
("sediment","small pieces of sand and mud at the bottom of water","משקע","small pieces of sand and mud that sink to the bottom of water",["foam","wave"],[
 ("The river left {sediment} on the bank.","small pieces of sand and mud at the bottom of water","The river left foam on the bank."),
 ("The {sediment} settled at the bottom of the lake.","small pieces of sand and mud at the bottom of water","The wave settled at the bottom of the lake."),
 ("Scientists studied the {sediment} from the sea.","small pieces of sand and mud at the bottom of water","Scientists studied the foam from the sea.")]),
("scholarship","gift of money for study","מלגה","money that is given to a student to pay for school",["ticket","fine"],[
 ("He needs a {scholarship} to go to university.","gift of money for study","He needs a ticket to go to university."),
 ("The {scholarship} pays for his books.","gift of money for study","The fine pays for his books."),
 ("The {scholarship} was given to the best student.","gift of money for study","The ticket was given to the best student.")]),
("plantation","large farm that grows one crop","מטע","a very large farm where one crop, such as tea or cotton, is grown",["village","harbor"],[
 ("The workers picked cotton on the {plantation}.","large farm that grows one crop","The workers picked cotton on the village."),
 ("They own a {plantation} in Brazil.","large farm that grows one crop","They own a harbor in Brazil."),
 ("The {plantation} grows coffee.","large farm that grows one crop","The village grows coffee.")]),
("sodium","soft metal found in salt","נתרן","a soft silver metal that is found in salt",["sugar","milk"],[
 ("Salt contains {sodium} and chlorine.","soft metal found in salt","Salt contains sugar and chlorine."),
 ("Too much {sodium} is bad for the heart.","soft metal found in salt","Too much sugar is bad for the heart."),
 ("The label shows how much {sodium} is in the soup.","soft metal found in salt","The label shows how much milk is in the soup.")]),
]
build(W,'scripts/packBatch63.json')
