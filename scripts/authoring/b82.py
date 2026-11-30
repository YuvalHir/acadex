import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('resistance','refusal to accept something','התנגדות','refusal to accept or support a change or idea',['support','interest'],[
 ('The plan met strong {resistance}.','opposition','The plan met strong support.'),
 ('There was little {resistance} to the change.','opposition','There was little interest to the change.'),
 ('Their {resistance} delayed the project.','refusal to accept the plan','Their support delayed the project.')]),
('approval','agreement that something is acceptable','אישור','agreement that something is acceptable or may go ahead',['rejection','criticism'],[
 ('We need your {approval} before we begin.','agreement','We need your rejection before we begin.'),
 ('The plan received official {approval}.','permission to go ahead','The plan received official criticism.'),
 ('She nodded in {approval}.','agreement','She nodded in rejection.')]),
('involvement','participation','מעורבות','the act of taking part in something',['absence','leadership'],[
 ('His {involvement} in the project helped us.','participation','His absence in the project helped us.'),
 ('We encourage parent {involvement} at school.','participation','We encourage parent absence at school.'),
 ('She denied any {involvement} in the crime.','participation','She denied any leadership in the crime.')]),
('recovery','return to health','החלמה','the process of becoming healthy again after an illness or injury',['relapse','treatment'],[
 ('Her {recovery} took several months.','return to health','Her treatment took several months.'),
 ('We wish him a full {recovery}.','return to health','We wish him a full relapse.'),
 ('Sleep is important during {recovery}.','the return to health','Sleep is important during treatment.')]),
('operator','person who runs a machine','מפעיל','a person whose job is to control a machine or piece of equipment',['designer','owner'],[
 ('The crane {operator} lifted the beam.','controller','The crane designer lifted the beam.'),
 ('Ask the {operator} to stop the machine.','person who runs the machine','Ask the owner to stop the machine.'),
 ('Each {operator} must complete safety training.','person who runs a machine','Each designer must complete safety training.')]),
('significance','importance','חשיבות','the importance or meaning of something',['size','accuracy'],[
 ('She explained the {significance} of the discovery.','importance','She explained the size of the discovery.'),
 ('The event has historical {significance}.','importance','The event has historical accuracy.'),
 ('I did not understand its {significance}.','importance','I did not understand its size.')]),
('consultant','person paid to give expert advice','יועץ','a person paid to give expert advice on a particular subject',['customer','trainee'],[
 ('They hired a {consultant} to improve sales.','person who gives expert advice','They hired a trainee to improve sales.'),
 ('The {consultant} recommended a new system.','person paid to give expert advice','The customer recommended a new system.'),
 ('She works as a business {consultant}.','adviser','She works as a business trainee.')]),
('segment','part','פלח','one part of something that is divided into sections',['whole','center'],[
 ('Each {segment} of the film lasts ten minutes.','part','Each center of the film lasts ten minutes.'),
 ('We examined one {segment} of the market.','part','We examined one whole of the market.'),
 ('Cut the orange into pieces and take one {segment}.','part','Cut the orange into pieces and take one center.')]),
('preference','greater liking for one thing than another','העדפה','a feeling of liking one thing more than another',['dislike','need'],[
 ('She has a {preference} for tea over coffee.','greater liking','She has a need for tea over coffee.'),
 ('Do you have a {preference}?','stronger liking for one option','Do you have a dislike?'),
 ('His {preference} was clear.','greater liking for one option','His need was clear.')]),
('incentive','reason to do something','תמריץ','something that encourages someone to do something',['warning','barrier'],[
 ('The bonus is an {incentive} to work harder.','extra reason','The bonus is a warning to work harder.'),
 ('They offered a financial {incentive}.','reward to encourage action','They offered a financial barrier.'),
 ('There is little {incentive} to change.','reason','There is little barrier to change.')]),
('capability','ability','יכולת','the ability to do something',['wish','permission'],[
 ('The team has the {capability} to win.','ability','The team has the permission to win.'),
 ('We tested the machine\'s {capability}.','ability','We tested the machine\'s wish.'),
 ('This task is beyond his {capability}.','ability','This task is beyond his permission.')]),
('awareness','knowledge that something exists','מודעות','knowledge or understanding of a situation or fact',['fear','avoidance'],[
 ('The campaign raised {awareness} of the disease.','public knowledge','The campaign raised fear of the disease.'),
 ('Her {awareness} of the risks saved her.','knowledge','Her avoidance of the risks saved her.'),
 ('We need greater {awareness} of this problem.','knowledge','We need greater fear of this problem.')]),
]
build(W,'scripts/packBatch82.json')
