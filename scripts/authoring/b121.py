import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('complexity','difficulty to understand','מורכבות','the state of having many parts that are hard to understand',['simplicity','beauty'],[
 ('Nobody understood the {complexity} of the problem.','difficulty','Nobody understood the simplicity of the problem.'),
 ('The {complexity} of the rules confused us.','difficulty','The simplicity of the rules confused us.'),
 ('Life has a lot of {complexity}.','trouble','Life has a lot of simplicity.')]),
('amendment','change to a text','תיקון','a change made to a law or document',['copy','delay'],[
 ('The senators voted on the {amendment}.','change','The senators voted on the delay.'),
 ('The {amendment} to the law passed easily.','change','The delay to the law passed easily.'),
 ('She wrote a small {amendment} on the form.','fix','She wrote a small copy on the form.')]),
('indication','sign that shows something','סימן','a sign or hint that shows something is true',['denial','secret'],[
 ('There was no {indication} of danger.','sign','There was no denial of danger.'),
 ('Dark clouds give a clear {indication} of rain.','sign','Dark clouds give a clear denial of rain.'),
 ('The test gave a strong {indication} of success.','hint','The test gave a strong secret of success.')]),
('accomplish','achieve','להשיג','to succeed in doing or finishing something',['fail','forget'],[
 ('She hopes to {accomplish} her goals this year.','achieve','She hopes to forget her goals this year.'),
 ('We can {accomplish} a lot in one day.','finish','We can forget a lot in one day.'),
 ('Hard work helps you {accomplish} great things.','achieve','Hard work helps you forget great things.')]),
('compromise','meet halfway','להתפשר','to agree by each side giving up something',['win','fight'],[
 ('Both sides must {compromise} to end the strike.','meet halfway','Both sides must fight to end the strike.'),
 ('I will {compromise} and wait until Friday.','give in','I will win and wait until Friday.'),
 ('Couples often {compromise} on where to live.','meet halfway','Couples often fight on where to live.')]),
('strengthen','make stronger','לחזק','to make something stronger',['weaken','cancel'],[
 ('Exercise will {strengthen} your muscles.','build up','Exercise will weaken your muscles.'),
 ('They plan to {strengthen} the old bridge.','reinforce','They plan to weaken the old bridge.'),
 ('Good friends {strengthen} us in hard times.','support','Good friends weaken us in hard times.')]),
('disagree','not agree','לא להסכים','to have a different opinion from someone',['agree','nod'],[
 ('I {disagree} with your opinion.','differ','I agree with your opinion.'),
 ('Doctors sometimes {disagree} about treatment.','argue','Doctors sometimes agree about treatment.'),
 ('My brother and I often {disagree}.','argue','My brother and I often agree.')]),
('pride','proud feeling','גאווה','a feeling of pleasure in your own work or in someone you love',['shame','envy'],[
 ('She felt great {pride} in her son.','joy','She felt great shame in her son.'),
 ('He swallowed his {pride} and said sorry.','self-respect','He swallowed his shame and said sorry.'),
 ('The town takes {pride} in its history.','joy','The town takes shame in its history.')]),
]
build(W,'scripts/packBatch121.json')
