import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('equality','being treated the same','שוויון','the state of having the same rights and status as others',['inequality','privilege'],[
 ('The law promotes {equality} for all citizens.','equal treatment','The law promotes inequality for all citizens.'),
 ('She fought for gender {equality}.','equal treatment','She fought for gender privilege.'),
 ('Real {equality} takes time to achieve.','equal treatment','Real privilege takes time to achieve.')]),
('equilibrium','state of balance','שיווי משקל','a state in which opposing forces are balanced',['chaos','motion'],[
 ('The market reached {equilibrium}.','a state of balance','The market reached chaos.'),
 ('The gymnast lost her {equilibrium}.','balance','The gymnast lost her motion.'),
 ('Nature seeks {equilibrium}.','balance','Nature seeks chaos.')]),
('essence','most important quality','מהות','the most important quality of something',['detail','surface'],[
 ('Honesty is the {essence} of friendship.','core','Honesty is the detail of friendship.'),
 ('Honesty is the {essence} of trust.','core','Honesty is the surface of trust.'),
 ('The book captures the {essence} of the city.','core','The book captures the surface of the city.')]),
('estimation','rough judgment of an amount','אומדן','a rough judgment of the size or value of something',['measurement','certainty'],[
 ('By my {estimation}, the trip will take two hours.','rough judgment','By my measurement, the trip will take two hours.'),
 ('The {estimation} of costs is difficult.','rough guessing','The certainty of costs is difficult.'),
 ('Her {estimation} was close to the real number.','rough guess','Her certainty was close to the real number.')]),
('ethics','rules about right and wrong','אתיקה','moral rules about what is right and wrong',['law','manners'],[
 ('Medical {ethics} protects patients.','rules of right and wrong','Medical law protects patients.'),
 ('She teaches business {ethics}.','rules of right and wrong','She teaches business manners.'),
 ('The committee discussed {ethics} for hours.','right and wrong','The committee discussed manners for hours.')]),
('execution','carrying out of a plan','ביצוע','the act of carrying out a plan or task',['planning','failure'],[
 ('The {execution} of the idea was perfect.','carrying out','The planning of the idea was perfect.'),
 ('Good ideas need careful {execution}.','carrying out','Good ideas need careful failure.'),
 ('The {execution} of the project took months.','carrying out','The failure of the project took months.')]),
('expertise','special skill or knowledge','מומחיות','special skill or knowledge in a particular area',['ignorance','luck'],[
 ('The job requires technical {expertise}.','special skill','The job requires technical ignorance.'),
 ('She shared her {expertise} with the team.','special knowledge','She shared her luck with the team.'),
 ('His {expertise} in law is well known.','special knowledge','His luck in law is well known.')]),
('facet','one side or part of something','היבט','one part or side of something with many parts',['whole','center'],[
 ('Each {facet} of the diamond shines.','side','Each whole of the diamond shines.'),
 ('Cost is only one {facet} of the problem.','side','Cost is only one whole of the problem.'),
 ('Every {facet} of her life changed.','side','Every center of her life changed.')]),
('faculty','teaching staff of a school','סגל','the group of teachers at a school or university',['students','visitors'],[
 ('The {faculty} voted on the new rules.','teaching staff','The students voted on the new rules.'),
 ('She joined the university {faculty} last year.','teaching staff','She joined the university visitors last year.'),
 ('The {faculty} met every Monday.','teaching staff','The visitors met every Monday.')]),
('feedback','response about how well someone did','משוב','comments about how well someone has done something',['silence','order'],[
 ('The teacher gave helpful {feedback}.','comments','The teacher gave helpful silence.'),
 ('We asked customers for {feedback}.','comments','We asked customers for silence.'),
 ('Her {feedback} improved the draft.','comments','Her order improved the draft.')]),
('fertility','ability to produce young or crops','פריון','the ability to have children or to produce crops',['weakness','hunger'],[
 ('Soil {fertility} affects the harvest.','ability to grow crops','Soil weakness affects the harvest.'),
 ('The study looked at human {fertility}.','ability to have children','The study looked at human hunger.'),
 ('The river valley is famous for its {fertility}.','ability to grow crops','The river valley is famous for its hunger.')]),
]
build(W,'scripts/packBatch96.json')
