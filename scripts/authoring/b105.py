import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('sponsorship','money support from a company','חסות','financial support given by a company in return for publicity',['theft','tax'],[
 ('The race received generous {sponsorship}.','paid backing','The race received generous theft.'),
 ('Her {sponsorship} deal covers all travel costs.','paid backing','Her tax deal covers all travel costs.'),
 ('The team lost its {sponsorship}.','paid backing','The team lost its tax.')]),
('stance','position or attitude on an issue','עמדה','a firm opinion or position on something',['silence','mistake'],[
 ('The mayor took a strong {stance} on crime.','firm position','The mayor took a strong silence on crime.'),
 ('Her {stance} on the issue surprised everyone.','firm position','Her mistake on the issue surprised everyone.'),
 ('The party softened its {stance}.','firm position','The party softened its silence.')]),
('stereotype','fixed idea about a group','סטריאוטיפ','a fixed and oversimplified idea about a type of person',['fact','portrait'],[
 ('The film relies on a tired {stereotype}.','fixed idea','The film relies on a tired fact.'),
 ('He tried to break the {stereotype}.','fixed idea','He tried to break the portrait.'),
 ('Each {stereotype} ignores individual differences.','fixed idea','Each portrait ignores individual differences.')]),
('subset','smaller group within a larger one','תת קבוצה','a smaller group of things taken from a larger group',['whole','total'],[
 ('The study looked at a small {subset} of patients.','smaller part','The study looked at a small whole of patients.'),
 ('Only a {subset} of the data was used.','smaller part','Only a total of the data was used.'),
 ('Cats are a {subset} of animals.','smaller group','Cats are a total of animals.')]),
('substitution','replacing one thing with another','החלפה','the act of putting one thing in place of another',['addition','repair'],[
 ('The coach made a late {substitution}.','replacement','The coach made a late addition.'),
 ('The recipe allows {substitution} of butter by oil.','replacement','The recipe allows addition of butter by oil.'),
 ('The {substitution} of old pipes cost a lot.','replacement','The repair of old pipes cost a lot.')]),
('syndrome','group of signs of a condition','תסמונת','a set of signs that together show a medical condition',['cure','symptom'],[
 ('Doctors named the new {syndrome}.','medical pattern','Doctors named the new cure.'),
 ('The rare {syndrome} affects the nerves.','medical pattern','The rare cure affects the nerves.'),
 ('Stress can lead to a burnout {syndrome}.','medical pattern','Stress can lead to a burnout cure.')]),
('synthesis','combining parts into a whole','סינתזה','the act of combining separate parts into a new whole',['analysis','breakdown'],[
 ('The book is a {synthesis} of many studies.','combination','The book is a breakdown of many studies.'),
 ('The {synthesis} of the drug took years.','making','The breakdown of the drug took years.'),
 ('Plants use light for food {synthesis}.','making','Plants use light for food breakdown.')]),
('terminology','special words used in a field','מינוח','the special words and phrases used in a particular subject',['grammar','slang'],[
 ('Medical {terminology} is hard to learn.','special words','Medical slang is hard to learn.'),
 ('The report uses legal {terminology}.','special words','The report uses legal slang.'),
 ('She explained the {terminology} to the class.','special words','She explained the slang to the class.')]),
('threshold','point where something begins','סף','the level or point at which something starts to happen',['limit','ceiling'],[
 ('He stood on the {threshold} of the house.','doorway','He stood on the ceiling of the house.'),
 ('The pain passed her {threshold}.','limit of endurance','The pain passed her ceiling.'),
 ('Sales passed the {threshold} for a bonus.','starting level','Sales passed the ceiling for a bonus.')]),
('tolerance','willingness to accept differences','סובלנות','the ability to accept people or things that you dislike',['anger','prejudice'],[
 ('The school teaches {tolerance} of others.','acceptance','The school teaches anger of others.'),
 ('Her {tolerance} made her popular.','acceptance','Her prejudice made her popular.'),
 ('Public {tolerance} grew over time.','acceptance','Public prejudice grew over time.')]),
('transaction','act of buying or selling','עסקה','an act of buying, selling or exchanging something',['refund','gift'],[
 ('The bank recorded each {transaction}.','purchase or sale','The bank recorded each refund.'),
 ('The {transaction} took only a minute.','purchase or sale','The gift took only a minute.'),
 ('Every {transaction} has a small fee.','purchase or sale','Every gift has a small fee.')]),
('transparency','openness','שקיפות','the quality of being open and easy to understand',['secrecy','delay'],[
 ('Voters demand {transparency} from the government.','openness','Voters demand secrecy from the government.'),
 ('The company promised full {transparency}.','openness','The company promised full secrecy.'),
 ('The {transparency} of the process built trust.','openness','The secrecy of the process built trust.')]),
]
build(W,'scripts/packBatch105.json')
