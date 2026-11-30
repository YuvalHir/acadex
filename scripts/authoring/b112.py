import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('optimum','best possible','אופטימלי','the best possible, or most suitable',['worst','average'],[
 ('This is the {optimum} temperature for growing tomatoes.','best','This is the worst temperature for growing tomatoes.'),
 ('Plants need the {optimum} amount of light.','best','Plants need the average amount of light.'),
 ('The coach chose the {optimum} moment to attack.','best','The coach chose the worst moment to attack.')]),
('null','having no value','ריק','having no value, force, or effect',['valid','full'],[
 ('The court declared the contract {null}.','invalid','The court declared the contract valid.'),
 ('The vote was {null} because of a mistake.','invalid','The vote was valid because of a mistake.'),
 ('The study found a {null} result.','zero','The study found a full result.')]),
('nominal','in name only','סמלי','small, or existing only in name',['huge','real'],[
 ('The museum charges a {nominal} fee.','tiny','The museum charges a huge fee.'),
 ('He is the {nominal} leader, but others decide.','in-name-only','He is the real leader, but others decide.'),
 ('The engine ran at {nominal} speed.','normal','The engine ran at huge speed.')]),
('peripheral','at the edge','היקפי','at the edge of something, or not very important',['central','vital'],[
 ('She saw a shape in her {peripheral} vision.','side','She saw a shape in her central vision.'),
 ('We skipped the {peripheral} issues.','minor','We skipped the vital issues.'),
 ('The printer is a {peripheral} device for the computer.','side','The printer is a central device for the computer.')]),
('parental','of parents','הורי','relating to a mother or father',['childish','public'],[
 ('The film needs {parental} guidance.','parent','The film needs childish guidance.'),
 ('They asked for {parental} permission.','parent','They asked for public permission.'),
 ('She took {parental} leave after the birth.','parent','She took public leave after the birth.')]),
('meaningful','full of meaning','משמעותי','having a clear purpose or an important meaning',['empty','pointless'],[
 ('She wanted a {meaningful} job.','worthwhile','She wanted an empty job.'),
 ('He gave her a {meaningful} look.','telling','He gave her an empty look.'),
 ('It was a {meaningful} talk about the future.','serious','It was a pointless talk about the future.')]),
('psychiatric','of mental illness','פסיכיאטרי','relating to the study and treatment of mental illness',['dental','surgical'],[
 ('She works in a {psychiatric} hospital.','mental-health','She works in a dental hospital.'),
 ('He needs {psychiatric} care.','mental-health','He needs surgical care.'),
 ('The doctor wrote a {psychiatric} report.','mental-health','The doctor wrote a dental report.')]),
('postgraduate','after a first degree','לימודי המשך','relating to study done after a first university degree',['beginner','school'],[
 ('She is a {postgraduate} student in physics.','graduate','She is a school student in physics.'),
 ('He applied for a {postgraduate} course.','graduate','He applied for a beginner course.'),
 ('The {postgraduate} students share an office.','graduate','The beginner students share an office.')]),
('oscillation','back-and-forth movement','תנודה','a regular movement back and forth',['stillness','fall'],[
 ('The {oscillation} of the pendulum slowed down.','swinging','The stillness of the pendulum slowed down.'),
 ('The {oscillation} of the bridge worried engineers.','swaying','The fall of the bridge worried engineers.'),
 ('Each {oscillation} takes one second.','swing','Each fall takes one second.')]),
('paradigm','model or pattern','פרדיגמה','a typical example or model that others follow',['exception','accident'],[
 ('The discovery caused a {paradigm} shift in science.','model','The discovery caused an exception shift in science.'),
 ('This is a {paradigm} of good design.','perfect example','This is an accident of good design.'),
 ('The old {paradigm} no longer explains the data.','model','The old accident no longer explains the data.')]),
('pardon','forgive officially','לחון','to forgive someone and free them from punishment',['punish','arrest'],[
 ('The president will {pardon} the prisoner.','forgive','The president will punish the prisoner.'),
 ('The king chose to {pardon} the thief.','forgive','The king chose to arrest the thief.'),
 ('Please {pardon} my late reply.','forgive','Please punish my late reply.')]),
('oxidize','react with oxygen','להתחמצן','to combine with oxygen, as iron does when it rusts',['shine','freeze'],[
 ('Iron will {oxidize} in damp air.','rust','Iron will shine in damp air.'),
 ('Cut apples {oxidize} and turn brown.','rust','Cut apples freeze and turn brown.'),
 ('Silver can {oxidize} and look dark.','tarnish','Silver can shine and look dark.')]),
]
build(W,'scripts/packBatch112.json')
