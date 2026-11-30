import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('aspect','part or feature of something','היבט','one part or feature of a situation or idea',['whole','cause'],[
 ('Cost is one important {aspect} of the plan.','part','Cost is one important whole of the plan.'),
 ('Each {aspect} of the problem needs study.','part','Each cause of the problem needs study.'),
 ('The social {aspect} of the job is key.','side','The social cause of the job is key.')]),
('audit','official check of accounts','ביקורת','an official check of a company\'s accounts',['party','speech'],[
 ('The company passed the yearly {audit}.','official check of its accounts','The company passed the yearly party.'),
 ('The tax office ordered a full {audit}.','official check of the accounts','The tax office ordered a full speech.'),
 ('The {audit} found no mistakes.','official check of the accounts','The speech found no mistakes.')]),
('authority','power to give orders','סמכות','the power to give orders or make decisions',['weakness','servant'],[
 ('The police have the {authority} to arrest people.','legal power','The police have the weakness to arrest people.'),
 ('She spoke with great {authority}.','confidence and power','She spoke with great weakness.'),
 ('The teacher has {authority} in the classroom.','power','The teacher has weakness in the classroom.')]),
('autonomy','freedom to make your own decisions','אוטונומיה','the freedom to govern or manage yourself',['control','dependence'],[
 ('The region wants more {autonomy}.','freedom to rule itself','The region wants more control.'),
 ('Workers value {autonomy} in their jobs.','freedom to decide','Workers value dependence in their jobs.'),
 ('Teenagers seek {autonomy} from their parents.','independence','Teenagers seek control from their parents.')]),
('availability','being ready to use or get','זמינות','the state of being ready to be used or obtained',['shortage','price'],[
 ('The {availability} of water is limited.','supply','The shortage of water is limited.'),
 ('Check the {availability} of rooms first.','supply','Check the price of rooms first.'),
 ('Her {availability} is limited this week.','free time','Her shortage is limited this week.')]),
('bacteria','tiny living things that can cause disease','חיידקים','very small living things, some of which cause disease',['vitamins','minerals'],[
 ('Some {bacteria} are harmful.','tiny germs','Some vitamins are harmful.'),
 ('The {bacteria} multiply quickly in warm food.','tiny germs','The minerals multiply quickly in warm food.'),
 ('Soap removes {bacteria} from your hands.','tiny germs','Soap removes minerals from your hands.')]),
('biology','study of living things','ביולוגיה','the science that studies living things',['physics','history'],[
 ('She teaches {biology} at school.','science of life','She teaches physics at school.'),
 ('He chose to study {biology}.','science of life','He chose to study history.'),
 ('Modern {biology} uses advanced tools.','science of life','Modern history uses advanced tools.')]),
('calculation','working out a number','חישוב','the process of working out an amount using math',['guess','mistake'],[
 ('Her {calculation} was correct.','math working','Her guess was correct.'),
 ('A quick {calculation} showed the cost.','math working','A quick guess showed the cost.'),
 ('The {calculation} took five minutes.','math working','The mistake took five minutes.')]),
('chemistry','study of substances and reactions','כימיה','the science that studies substances and how they change',['geography','literature'],[
 ('He failed the {chemistry} exam.','science of substances','He failed the geography exam.'),
 ('She loves {chemistry} class.','science of substances','She loves literature class.'),
 ('{chemistry} explains why iron rusts.','science of substances','Literature explains why iron rusts.')]),
('civilization','advanced human society','תרבות','a human society with a high level of development',['wilderness','tribe'],[
 ('The ancient {civilization} built great cities.','advanced society','The ancient wilderness built great cities.'),
 ('Writing was key to early {civilization}.','advanced society','Writing was key to early wilderness.'),
 ('The {civilization} lasted a thousand years.','advanced society','The tribe lasted a thousand years.')]),
('classification','sorting into groups','סיווג','the process of sorting things into groups by their features',['mixing','removal'],[
 ('The {classification} of plants is complex.','sorting into groups','The mixing of plants is complex.'),
 ('Each {classification} has clear rules.','sorting method','Each mixing has clear rules.'),
 ('The library changed its {classification} of books.','sorting system','The library changed its mixing of books.')]),
('commodity','product that is bought and sold','סחורה','a product, such as oil or wheat, that is bought and sold',['service','gift'],[
 ('Oil is a valuable {commodity}.','traded product','Oil is a valuable service.'),
 ('The price of this {commodity} rose.','traded product','The price of this gift rose.'),
 ('Wheat is a basic {commodity}.','traded product','Wheat is a basic service.')]),
]
build(W,'scripts/packBatch89.json')
