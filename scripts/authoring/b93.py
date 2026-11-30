import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('computation','process of calculating','חישוב','the process of working something out using numbers or a computer',['guess','description'],[
 ('The {computation} took the computer an hour.','calculating','The guess took the computer an hour.'),
 ('Her {computation} showed a small error.','calculating','Her description showed a small error.'),
 ('Fast {computation} needs a strong processor.','calculating','Fast description needs a strong processor.')]),
('configuration','way parts are arranged','תצורה','the way the parts of something are arranged or set up',['damage','price'],[
 ('The {configuration} of the network is simple.','arrangement','The damage of the network is simple.'),
 ('He changed the {configuration} of the room.','arrangement','He changed the price of the room.'),
 ('Check the {configuration} before you start.','setup','Check the damage before you start.')]),
('contour','outline of a shape','קו מתאר','the outline of a shape or the line showing its edge',['center','texture'],[
 ('She traced the {contour} of the hill.','outline','She traced the center of the hill.'),
 ('The map shows each {contour} of the coast.','outline','The map shows each texture of the coast.'),
 ('The {contour} of his face was sharp.','outline','The center of his face was sharp.')]),
('contrary','opposite','הפוך','completely different from what was said or expected',['similar','identical'],[
 ('The results were {contrary} to our hopes.','opposite','The results were similar to our hopes.'),
 ('His view is {contrary} to mine.','opposite','His view is identical to mine.'),
 ('The facts are {contrary} to the claim.','opposite','The facts are similar to the claim.')]),
('coordination','working well together','תיאום','the skill of making parts or people work well together',['conflict','confusion'],[
 ('Good {coordination} is vital for the team.','working together','Good conflict is vital for the team.'),
 ('The dancer has excellent {coordination}.','smooth movement','The dancer has excellent confusion.'),
 ('Poor {coordination} caused delays.','teamwork','Poor conflict caused delays.')]),
('correspondence','letters or messages between people','התכתבות','the exchange of letters or messages',['silence','argument'],[
 ('She read all the {correspondence} from the school.','letters','She read all the silence from the school.'),
 ('Their {correspondence} lasted for years.','exchange of letters','Their argument lasted for years.'),
 ('He kept the {correspondence} in a box.','letters','He kept the argument in a box.')]),
('cue','signal to act','רמז','a signal that tells someone when to do something',['mistake','delay'],[
 ('The actor waited for his {cue}.','signal','The actor waited for his mistake.'),
 ('The bell was our {cue} to leave.','signal','The bell was our delay to leave.'),
 ('She took the {cue} and began to sing.','signal','She took the delay and began to sing.')]),
('dependence','needing something to survive','תלות','the state of needing someone or something for support',['freedom','strength'],[
 ('The country\'s {dependence} on oil is high.','reliance','The country\'s strength on oil is high.'),
 ('Their {dependence} on each other grew.','reliance','Their freedom on each other grew.'),
 ('The report warns of growing {dependence}.','reliance','The report warns of growing strength.')]),
('deviation','difference from the usual path','סטייה','a difference from what is normal or expected',['match','average'],[
 ('There was a small {deviation} from the plan.','difference','There was a small match from the plan.'),
 ('Any {deviation} from the rules is punished.','difference','Any match from the rules is punished.'),
 ('The test found one {deviation} in the results.','difference','The test found one match in the results.')]),
('discrimination','unfair treatment of a group','אפליה','unfair treatment of people because of who they are',['fairness','praise'],[
 ('The law bans {discrimination} at work.','unfair treatment','The law bans fairness at work.'),
 ('She faced {discrimination} because of her age.','unfair treatment','She faced praise because of her age.'),
 ('Open {discrimination} hurts whole communities.','unfair treatment','Open fairness hurts whole communities.')]),
('dissertation','long academic paper','עבודת גמר','a long piece of writing done for a university degree',['letter','poem'],[
 ('She is writing her {dissertation} on bees.','long research paper','She is writing her letter on bees.'),
 ('He defended his {dissertation} in June.','long research paper','He defended his poem in June.'),
 ('The {dissertation} took three years.','long research paper','The poem took three years.')]),
('distribution','spreading out among people or places','חלוקה','the act of giving out or spreading something among many',['collection','shortage'],[
 ('The {distribution} of food began at dawn.','handing out','The collection of food began at dawn.'),
 ('The {distribution} of wealth is uneven.','sharing out','The shortage of wealth is uneven.'),
 ('The company handles the {distribution} of books.','delivery','The company handles the collection of books.')]),
]
build(W,'scripts/packBatch93.json')
