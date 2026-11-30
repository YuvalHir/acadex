import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('genetics','study of inherited traits','גנטיקה','the science of how traits pass from parents to children',['geography','chemistry'],[
 ('She studies {genetics} at university.','study of inherited traits','She studies geography at university.'),
 ('Modern {genetics} can predict some diseases.','study of inherited traits','Modern chemistry can predict some diseases.'),
 ('His interest in {genetics} began in school.','study of inherited traits','His interest in chemistry began in school.')]),
('globalization','growth of worldwide connections','גלובליזציה','the process by which the world becomes more closely connected',['isolation','tradition'],[
 ('Rapid {globalization} has changed trade.','growth of worldwide connections','Rapid isolation has changed trade.'),
 ('Fast travel helped {globalization} spread.','worldwide connection','Fast travel helped isolation spread.'),
 ('Critics blame {globalization} for lost jobs.','worldwide connection','Critics blame isolation for lost jobs.')]),
('immune','protected against a disease','חסין','protected from a disease or not affected by something',['sick','weak'],[
 ('She is {immune} to the virus.','protected','She is sick to the virus.'),
 ('Children are {immune} after the vaccine.','protected','Children are weak after the vaccine.'),
 ('No one is {immune} from mistakes.','safe','No one is weak from mistakes.')]),
('impact','strong effect','השפעה','a strong effect that something has on a person or thing',['delay','cause'],[
 ('The new law had a big {impact}.','strong effect','The new law had a big delay.'),
 ('Climate change has a strong {impact} on farming.','strong effect','Climate change has a strong cause on farming.'),
 ('The film made a lasting {impact}.','strong effect','The film made a lasting delay.')]),
('inequality','unfair difference between groups','אי שוויון','an unfair difference in wealth, rights or chances between groups',['equality','fairness'],[
 ('Income {inequality} is growing.','unfair difference','Income equality is growing.'),
 ('The report studied social {inequality}.','unfair difference','The report studied social fairness.'),
 ('Education can reduce {inequality}.','unfair difference','Education can reduce fairness.')]),
('inference','conclusion from evidence','הסקה','a conclusion reached from evidence rather than direct proof',['fact','doubt'],[
 ('She made a fair {inference} from the data.','conclusion','She made a fair fact from the data.'),
 ('That {inference} is not supported by the facts.','conclusion','That doubt is not supported by the facts.'),
 ('The detective drew a clever {inference}.','conclusion','The detective drew a clever doubt.')]),
('infinity','endless space or number','אינסוף','a limitless amount, space or time with no end',['zero','boundary'],[
 ('The universe seems to stretch to {infinity}.','endless distance','The universe seems to stretch to zero.'),
 ('Mathematicians study {infinity}.','endless amount','Mathematicians study zero.'),
 ('The line runs on to {infinity}.','endless distance','The line runs on to zero.')]),
('instability','lack of steadiness','חוסר יציבות','the state of being likely to change suddenly or fall',['stability','peace'],[
 ('Political {instability} scared investors.','lack of steadiness','Political stability scared investors.'),
 ('The {instability} of the bridge worried engineers.','lack of steadiness','The stability of the bridge worried engineers.'),
 ('Economic {instability} caused panic.','lack of steadiness','Economic peace caused panic.')]),
('integration','joining parts into a whole','שילוב','the act of combining parts so they work as one',['separation','division'],[
 ('The {integration} of new workers went well.','joining in','The separation of new workers went well.'),
 ('The software supports easy {integration}.','joining together','The software supports easy separation.'),
 ('Social {integration} takes patience.','joining in','Social division takes patience.')]),
('intensity','strength or force','עוצמה','the quality of being very strong, deep or extreme',['weakness','calm'],[
 ('The {intensity} of the storm grew.','strength','The weakness of the storm grew.'),
 ('She trains with great {intensity}.','strength and focus','She trains with great calm.'),
 ('The {intensity} of the light hurt his eyes.','strength','The weakness of the light hurt his eyes.')]),
('interface','point where two systems meet','ממשק','the point where two systems, people or machines connect',['wall','gap'],[
 ('The app has a simple {interface}.','point of contact','The app has a simple wall.'),
 ('The {interface} between the two programs failed.','point of contact','The gap between the two programs failed.'),
 ('Users like the clean {interface}.','point of contact','Users like the clean wall.')]),
('justification','reason that shows something is right','הצדקה','a good reason that shows something is right or fair',['excuse','blame'],[
 ('There is no {justification} for violence.','good reason','There is no blame for violence.'),
 ('She gave a clear {justification} for the cost.','good reason','She gave a clear blame for the cost.'),
 ('The {justification} was accepted by the court.','good reason','The blame was accepted by the court.')]),
]
build(W,'scripts/packBatch98.json')
