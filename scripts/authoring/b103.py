import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('precipitation','rain or snow falling','משקעים','water that falls from the sky as rain, snow or hail',['drought','sunshine'],[
 ('Annual {precipitation} is low in the desert.','rain and snow','Annual drought is low in the desert.'),
 ('Heavy {precipitation} caused floods.','rain and snow','Heavy sunshine caused floods.'),
 ('The map shows average {precipitation}.','rain and snow','The map shows average sunshine.')]),
('processor','machine part that handles data','מעבד','the part of a computer that carries out instructions',['screen','keyboard'],[
 ('The new {processor} is very fast.','computer chip','The new screen is very fast.'),
 ('The {processor} overheated during the game.','computer chip','The keyboard overheated during the game.'),
 ('This laptop has a powerful {processor}.','computer chip','This laptop has a powerful screen.')]),
('progression','gradual forward movement','התקדמות','a gradual movement from one stage to the next',['collapse','repetition'],[
 ('The {progression} of the illness was slow.','gradual advance','The collapse of the illness was slow.'),
 ('The story follows a natural {progression}.','step-by-step advance','The story follows a natural repetition.'),
 ('Her {progression} through the levels was fast.','advance','Her repetition through the levels was fast.')]),
('proposition','idea put forward for consideration','הצעה','a plan or idea suggested for others to consider',['refusal','command'],[
 ('She made a clear {proposition} to the board.','suggested plan','She made a clear refusal to the board.'),
 ('The {proposition} was voted down.','suggested plan','The refusal was voted down.'),
 ('This is a tempting {proposition}.','suggested plan','This is a tempting command.')]),
('psychology','study of the mind and behavior','פסיכולוגיה','the science that studies the mind and how people behave',['geology','economics'],[
 ('She studies {psychology} at university.','mind science','She studies geology at university.'),
 ('Child {psychology} interests him.','mind science','Child geology interests him.'),
 ('His book explains the {psychology} of fear.','mind science','His book explains the economics of fear.')]),
('rationality','ability to think with reason','רציונליות','the quality of being based on clear reason',['emotion','madness'],[
 ('The debate lacked {rationality}.','clear reasoning','The debate lacked emotion.'),
 ('She values {rationality} in decisions.','clear reasoning','She values madness in decisions.'),
 ('Economists assume human {rationality}.','clear reasoning','Economists assume human madness.')]),
('realism','showing things as they are','ריאליזם','the practice of showing or accepting things as they really are',['fantasy','hope'],[
 ('The novel is praised for its {realism}.','true-to-life style','The novel is praised for its fantasy.'),
 ('The painter is known for her {realism}.','true-to-life style','The painter is known for her fantasy.'),
 ('His {realism} saved the project.','facing the facts','His hope saved the project.')]),
('regime','system of government','משטר','a government, especially one that is not elected fairly',['election','protest'],[
 ('The old {regime} fell in a day.','ruling government','The old election fell in a day.'),
 ('People feared the military {regime}.','ruling government','People feared the military protest.'),
 ('The {regime} banned free speech.','ruling government','The protest banned free speech.')]),
('rehabilitation','recovery after illness or crime','שיקום','the process of helping someone return to normal life after illness or prison',['injury','arrest'],[
 ('His {rehabilitation} took six months.','recovery','His injury took six months.'),
 ('The prison offers {rehabilitation} for inmates.','recovery help','The prison offers arrest for inmates.'),
 ('Physical {rehabilitation} helped her walk.','recovery','Physical injury helped her walk.')]),
('rejection','refusal to accept','דחייה','the act of refusing to accept or agree',['approval','welcome'],[
 ('She feared {rejection} from her friends.','refusal','She feared approval from her friends.'),
 ('The {rejection} of the offer surprised us.','refusal','The approval of the offer surprised us.'),
 ('His {rejection} of the plan was firm.','refusal','His welcome of the plan was firm.')]),
('reliability','being dependable','אמינות','the quality of being trusted to work well',['doubt','speed'],[
 ('The {reliability} of the car is excellent.','dependability','The doubt of the car is excellent.'),
 ('Tests measure the {reliability} of the data.','dependability','Tests measure the speed of the data.'),
 ('She is known for her {reliability}.','dependability','She is known for her doubt.')]),
('repertoire','set of pieces a performer knows','רפרטואר','all the songs or pieces that a performer can play',['audience','instrument'],[
 ('The singer has a large {repertoire}.','set of songs','The singer has a large audience.'),
 ('Her {repertoire} includes jazz and folk.','set of songs','Her instrument includes jazz and folk.'),
 ('The pianist added a new piece to his {repertoire}.','set of pieces','The pianist added a new piece to his audience.')]),
]
build(W,'scripts/packBatch103.json')
