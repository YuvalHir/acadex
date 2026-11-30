import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('anthropology','study of human cultures','אנתרופולוגיה','the science that studies human societies and their cultures',['astronomy','economics'],[
 ('She studied {anthropology} at university.','study of human cultures','She studied astronomy at university.'),
 ('{anthropology} explores how cultures differ.','The study of human cultures','Astronomy explores how cultures differ.'),
 ('His interest in {anthropology} began on a trip.','study of human cultures','His interest in economics began on a trip.')]),
('archaeology','study of ancient remains','ארכיאולוגיה','the study of the past through objects and buildings found in the ground',['geology','astronomy'],[
 ('He works in {archaeology}.','study of ancient remains','He works in geology.'),
 ('{archaeology} helps us understand ancient life.','The study of ancient remains','Geology helps us understand ancient life.'),
 ('She dreamed of a career in {archaeology}.','study of ancient remains','She dreamed of a career in astronomy.')]),
('biologist','scientist who studies living things','ביולוג','a scientist who studies living things',['chemist','engineer'],[
 ('The {biologist} studied frogs.','scientist of living things','The chemist studied frogs.'),
 ('A {biologist} counted the fish.','scientist of living things','A chemist counted the fish.'),
 ('The {biologist} took samples from the river.','scientist of living things','The engineer took samples from the river.')]),
('biodiversity','variety of life in a place','מגוון ביולוגי','the variety of plant and animal life in a place',['pollution','population'],[
 ('The rainforest has great {biodiversity}.','variety of life','The rainforest has great pollution.'),
 ('Farming can reduce {biodiversity}.','variety of life','Farming can reduce pollution.'),
 ('Protecting {biodiversity} is a global goal.','variety of life','Protecting population is a global goal.')]),
('bulk','large size or amount','כמות גדולה','a large size or amount of something',['fraction','shortage'],[
 ('We buy rice in {bulk}.','large amounts','We buy rice in fraction.'),
 ('The {bulk} of the work is done.','main part','The fraction of the work is done.'),
 ('The {bulk} of the audience was young.','majority','The fraction of the audience was young.')]),
('capitalist','supporter of private business','קפיטליסט','a person who believes in private ownership and free trade',['socialist','farmer'],[
 ('The {capitalist} invested in new factories.','business owner','The socialist invested in new factories.'),
 ('He is a rich {capitalist}.','business owner','He is a rich socialist.'),
 ('The {capitalist} supports free markets.','supporter of free business','The socialist supports free markets.')]),
('circulation','movement around a system','זרימה','the movement of something, such as blood, around a system',['blockage','storage'],[
 ('Exercise improves blood {circulation}.','flow','Exercise improves blood blockage.'),
 ('The newspaper has a large {circulation}.','number of copies sold','The newspaper has a large storage.'),
 ('Poor {circulation} makes her hands cold.','flow of blood','Poor storage makes her hands cold.')]),
('closure','act of closing','סגירה','the act of shutting something permanently, or an ending',['opening','growth'],[
 ('The factory announced its {closure}.','shutting down','The factory announced its opening.'),
 ('The {closure} of the road caused delays.','shutting','The opening of the road caused delays.'),
 ('The family wanted {closure} after the loss.','a sense of ending','The family wanted opening after the loss.')]),
('commentary','spoken or written remarks','פרשנות','spoken or written remarks about an event or text',['silence','advertisement'],[
 ('The radio {commentary} was exciting.','spoken remarks','The radio silence was exciting.'),
 ('She wrote a long {commentary} on the poem.','set of remarks','She wrote a long advertisement on the poem.'),
 ('The {commentary} explained the match.','spoken remarks','The silence explained the match.')]),
('colonial','relating to colonies','קולוניאלי','connected with the control of one country over another',['modern','native'],[
 ('The town has {colonial} architecture.','from the age of colonies','The town has modern architecture.'),
 ('The {colonial} period lasted two centuries.','era of colonies','The modern period lasted two centuries.'),
 ('The building is {colonial}.','from the age of colonies','The building is modern.')]),
('atomic','relating to atoms','אטומי','connected with atoms, the tiny parts that make up matter',['solar','mechanical'],[
 ('The bomb is {atomic}.','powered by atoms','The bomb is solar.'),
 ('The {atomic} structure of iron is regular.','particle','The solar structure of iron is regular.'),
 ('The energy is {atomic}.','from atoms','The energy is solar.')]),
('cognitive','relating to thinking and understanding','קוגניטיבי','connected with thinking, learning and understanding',['physical','emotional'],[
 ('Her main skills are {cognitive}.','related to thinking','Her main skills are physical.'),
 ('The test measures {cognitive} ability.','mental','The test measures physical ability.'),
 ('The decline was {cognitive}.','related to thinking','The decline was physical.')]),
]
build(W,'scripts/packBatch90.json')
