import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('incidence','how often something happens','שכיחות','the rate at which something happens',['absence','cure'],[
 ('The {incidence} of flu rises in winter.','rate','The absence of flu rises in winter.'),
 ('The study measured the {incidence} of crime.','rate','The study measured the cure of crime.'),
 ('A high {incidence} of disease worried doctors.','rate','A high cure of disease worried doctors.')]),
('inclusion','including someone in a group','הכללה','the act of making someone part of a group',['exclusion','rejection'],[
 ('The school promotes {inclusion} of all children.','making everyone part','The school promotes exclusion of all children.'),
 ('Her {inclusion} in the team surprised her.','being part','Her rejection in the team surprised her.'),
 ('Social {inclusion} improves health.','making everyone part','Social exclusion improves health.')]),
('induction','formal introduction to a job','הכשרה','a formal welcome and introduction when starting a new job or role',['dismissal','promotion'],[
 ('New staff attend the {induction}.','welcome course','New staff attend the dismissal.'),
 ('The {induction} lasted two days.','welcome course','The dismissal lasted two days.'),
 ('She enjoyed her {induction} week.','welcome','She enjoyed her promotion week.')]),
('interval','gap of time between events','מרווח','a period of time between two events',['moment','duration'],[
 ('There was a long {interval} between the acts.','gap','There was a long moment between the acts.'),
 ('Take the pills at a fixed {interval}.','gap','Take the pills at a fixed moment.'),
 ('The {interval} between buses is ten minutes.','gap','The moment between buses is ten minutes.')]),
('junior','lower in rank or age','זוטר','lower in rank or position than others',['senior','retired'],[
 ('She is a {junior} doctor.','lower-ranking','She is a senior doctor.'),
 ('He holds a {junior} position at the firm.','lower-ranking','He holds a senior position at the firm.'),
 ('The {junior} staff work long hours.','lower-ranking','The senior staff work long hours.')]),
('lifestyle','way a person lives','אורח חיים','the way in which a person or group lives',['income','hobby'],[
 ('A healthy {lifestyle} prevents illness.','way of living','A healthy income prevents illness.'),
 ('They chose a quiet {lifestyle} in the country.','way of living','They chose a quiet income in the country.'),
 ('His {lifestyle} is expensive.','way of living','His hobby is expensive.')]),
('lifetime','length of someone\'s life','חיים','the whole time that a person is alive',['moment','season'],[
 ('She saw great change in her {lifetime}.','whole life','She saw great change in her moment.'),
 ('It was the chance of a {lifetime}.','whole life','It was the chance of a season.'),
 ('He gave a {lifetime} of service.','whole life','He gave a season of service.')]),
('likelihood','chance that something will happen','סבירות','the chance that something will happen',['certainty','impossibility'],[
 ('There is a strong {likelihood} of rain.','chance','There is a strong certainty of rain.'),
 ('The {likelihood} of success is low.','chance','The impossibility of success is low.'),
 ('The test shows the {likelihood} of error.','chance','The test shows the certainty of error.')]),
('linguistics','scientific study of language','בלשנות','the scientific study of language and its structure',['geology','medicine'],[
 ('She teaches {linguistics} at university.','study of language','She teaches geology at university.'),
 ('{linguistics} explains how languages change.','The study of language','Geology explains how languages change.'),
 ('His degree is in {linguistics}.','study of language','His degree is in medicine.')]),
('machinery','machines as a group','מכונות','machines or the moving parts of a machine',['furniture','clothing'],[
 ('The factory bought new {machinery}.','machines','The factory bought new furniture.'),
 ('Heavy {machinery} blocked the road.','machines','Heavy furniture blocked the road.'),
 ('The {machinery} needs oil.','machines','The clothing needs oil.')]),
('magnitude','great size or importance','עוצמה','the great size or importance of something',['smallness','color'],[
 ('The {magnitude} of the disaster shocked everyone.','great size','The smallness of the disaster shocked everyone.'),
 ('The earthquake had a high {magnitude}.','strength','The earthquake had a high color.'),
 ('They did not grasp the {magnitude} of the task.','great size','They did not grasp the smallness of the task.')]),
('manipulation','controlling someone or something cleverly','מניפולציה','the act of controlling someone or something in a clever, unfair way',['honesty','respect'],[
 ('The ad was a clear {manipulation} of the public.','unfair control','The ad was a clear honesty of the public.'),
 ('She hated his emotional {manipulation}.','unfair control','She hated his emotional respect.'),
 ('Data {manipulation} led to false results.','unfair changing','Data honesty led to false results.')]),
]
build(W,'scripts/packBatch99.json')
