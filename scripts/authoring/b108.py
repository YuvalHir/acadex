import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('thermal','of heat','תרמי','relating to heat or temperature',['sound','electric'],[
 ('She wore {thermal} underwear in winter.','heat-keeping','She wore sound underwear in winter.'),
 ('The spa has {thermal} springs.','hot','The spa has electric springs.'),
 ('The camera takes {thermal} pictures.','heat','The camera takes sound pictures.')]),
('tropical','hot and wet, like near the equator','טרופי','relating to the hot and wet regions near the equator',['arctic','dry'],[
 ('They spent a week on a {tropical} island.','hot','They spent a week on an arctic island.'),
 ('Bananas grow in {tropical} places.','hot','Bananas grow in arctic places.'),
 ('The {tropical} storm hit the coast.','hot-weather','The arctic storm hit the coast.')]),
('turbulent','rough and unsteady','סוער','rough and unsteady, with sudden changes',['calm','steady'],[
 ('The plane shook in the {turbulent} air.','rough','The plane shook in the calm air.'),
 ('It was a {turbulent} time for the country.','troubled','It was a calm time for the country.'),
 ('The {turbulent} river carried the boat away.','rough','The steady river carried the boat away.')]),
('static','not moving or changing','סטטי','not moving or changing',['active','changing'],[
 ('The picture on the screen stayed {static}.','still','The picture on the screen stayed active.'),
 ('Prices were {static} all year.','unchanging','Prices were changing all year.'),
 ('Her life felt {static} and dull.','unchanging','Her life felt active and dull.')]),
('strategic','planned to reach a goal','אסטרטגי','done as part of a careful plan to reach a goal',['accidental','pointless'],[
 ('It was a {strategic} move by the company.','planned','It was an accidental move by the company.'),
 ('The army took a {strategic} position on the hill.','planned','The army took a pointless position on the hill.'),
 ('She made a {strategic} decision to wait.','planned','She made a pointless decision to wait.')]),
('vertical','straight up and down','אנכי','going straight up and down',['flat','sloping'],[
 ('The wall was almost {vertical}.','straight up','The wall was almost flat.'),
 ('Draw a {vertical} line on the page.','straight-up','Draw a flat line on the page.'),
 ('The climbers faced a {vertical} cliff.','straight-up','The climbers faced a flat cliff.')]),
('verbal','spoken, not written','מילולי','spoken in words, not written',['written','silent'],[
 ('They made a {verbal} agreement.','spoken','They made a written agreement.'),
 ('He gave a {verbal} warning first.','spoken','He gave a silent warning first.'),
 ('The test checks {verbal} skills.','word','The test checks silent skills.')]),
('polar','of the far north or south','קוטבי','relating to the North or South Pole',['tropical','local'],[
 ('The {polar} bear walked across the ice.','icy','The tropical bear walked across the ice.'),
 ('Scientists study the {polar} ice.','icy','Scientists study the local ice.'),
 ('The {polar} night lasts for months.','icy','The tropical night lasts for months.')]),
('profound','very deep','עמוק','very deep or strong, in feeling or meaning',['shallow','trivial'],[
 ('Her death had a {profound} effect on him.','deep','Her death had a shallow effect on him.'),
 ('He asked a {profound} question about life.','deep','He asked a trivial question about life.'),
 ('There is a {profound} difference between the two.','deep','There is a trivial difference between the two.')]),
('progressive','favoring change and new ideas','מתקדם','favoring new ideas and social change',['conservative','slow'],[
 ('She is known for her {progressive} views.','modern','She is known for her conservative views.'),
 ('The school has a {progressive} approach to teaching.','modern','The school has a conservative approach to teaching.'),
 ('He voted for the {progressive} candidate.','modern','He voted for the conservative candidate.')]),
('sensory','of the senses','חושי','relating to the senses, such as sight and touch',['mental','muscular'],[
 ('The eye is a {sensory} organ.','sense','The eye is a mental organ.'),
 ('Babies learn through {sensory} play.','sense','Babies learn through mental play.'),
 ('The museum offers a {sensory} experience.','sense','The museum offers a muscular experience.')]),
('reactive','quick to react','תגובתי','tending to react quickly to something',['calm','inactive'],[
 ('Sodium is a highly {reactive} metal.','quick-changing','Sodium is a highly inactive metal.'),
 ('The dog is {reactive} around strangers.','quick to respond','The dog is calm around strangers.'),
 ('We need a plan, not a {reactive} response.','knee-jerk','We need a plan, not a calm response.')]),
]
build(W,'scripts/packBatch108.json')
