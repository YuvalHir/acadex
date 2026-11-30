import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('acquisition','purchase','רכישה','the act of buying or getting something',['sale','loan'],[
 ('The {acquisition} of the company took months.','purchase','The sale of the company took months.'),
 ('They announced a new {acquisition}.','purchase','They announced a new loan.'),
 ('This {acquisition} doubled their business.','purchase','This loan doubled their business.')]),
('enterprise','business','מיזם','a business or company',['charity','school'],[
 ('She started a small {enterprise}.','business','She started a small school.'),
 ('The {enterprise} employs fifty people.','business','The charity employs fifty people.'),
 ('They invested in a local {enterprise}.','business','They invested in a local school.')]),
('specialist','expert','מומחה','a person who knows a lot about one particular subject',['beginner','customer'],[
 ('The doctor sent me to a {specialist}.','medical expert','The doctor sent me to a beginner.'),
 ('She is a {specialist} in ancient history.','leading expert','She is a beginner in ancient history.'),
 ('Ask a {specialist} about the problem.','trained expert','Ask a customer about the problem.')]),
('database','organized collection of information','מסד נתונים','an organized collection of information stored on a computer',['website','program'],[
 ('The {database} contains customer names.','organized collection of information','The website contains customer names.'),
 ('We searched the {database} for her address.','organized collection of information','We searched the program for her address.'),
 ('They updated the {database} yesterday.','organized collection of information','They updated the website yesterday.')]),
('ratio','relative amount','יחס','the relationship between two amounts, showing how much of one there is compared with the other',['sum','average'],[
 ('The {ratio} of teachers to students is one to twenty.','relative number','The sum of teachers to students is one to twenty.'),
 ('Mix flour and water in a {ratio} of two to one.','proportion','Mix flour and water in a sum of two to one.'),
 ('The {ratio} remained the same.','relative amount','The average remained the same.')]),
('pollution','harmful waste in the environment','זיהום','harmful substances or waste in the air, water or land',['wildlife','sunlight'],[
 ('The factory caused serious {pollution}.','harm to the environment from waste','The factory caused serious wildlife.'),
 ('Air {pollution} affects our health.','contamination','Air sunlight affects our health.'),
 ('The river is suffering from {pollution}.','harmful waste','The river is suffering from sunlight.')]),
('analyst','person who studies information carefully','אנליסט','a person whose job is to study information and explain what it means',['reporter','manager'],[
 ('The {analyst} studied the sales figures.','person who studies information carefully','The manager studied the sales figures.'),
 ('She works as a financial {analyst}.','data expert','She works as a financial reporter.'),
 ('We asked the {analyst} to explain the results.','person who studies information carefully','We asked the reporter to explain the results.')]),
('independence','freedom to act without being controlled','עצמאות','freedom from being controlled by another person or country',['power','wealth'],[
 ('The country gained {independence}.','freedom from outside control','The country gained wealth.'),
 ('Young people often want more {independence}.','freedom to make their own choices','Young people often want more wealth.'),
 ('She values her {independence}.','freedom to make her own choices','She values her power.')]),
('intervention','action taken to change a situation','התערבות','action taken to influence or improve a situation',['observation','withdrawal'],[
 ('Early {intervention} saved his life.','action to help','Early observation saved his life.'),
 ('The crisis required government {intervention}.','action','The crisis required government withdrawal.'),
 ('Her {intervention} stopped the argument.','action to help','Her observation stopped the argument.')]),
('dimension','measurement in one direction','ממד','a measurement of length, width or height',['weight','temperature'],[
 ('Length is one {dimension} of the box.','measurement','Length is one temperature of the box.'),
 ('Measure each {dimension} before ordering the shelf.','length, width or height','Measure each weight before ordering the shelf.'),
 ('The final {dimension} on the plan is the height.','measurement','The final temperature on the plan is the height.')]),
('quantity','amount','כמות','how much or how many of something there is',['quality','price'],[
 ('We need a large {quantity} of water.','amount','We need a large quality of water.'),
 ('Check the {quantity} before you pay.','amount','Check the price before you pay.'),
 ('The recipe gives the exact {quantity}.','amount','The recipe gives the exact quality.')]),
('frequency','number of times something happens','תדירות','how often something happens within a period of time',['speed','duration'],[
 ('The {frequency} of storms has increased.','number of occurrences','The duration of storms has increased.'),
 ('We measured the {frequency} of these events.','number of occurrences','We measured the speed of these events.'),
 ('The buses run with greater {frequency} now.','regularity','The buses run with greater duration now.')]),
]
build(W,'scripts/packBatch81.json')
