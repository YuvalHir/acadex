import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('gram','tiny unit of weight','גרם','a small unit of weight, one thousandth of a kilo',['ton','meter'],[
 ('Add one {gram} of sugar.', 'weight unit', 'Add one ton of sugar.'),
 ('The letter weighs one {gram}.', 'weight unit', 'The letter weighs one meter.'),
 ('Each coin is only one {gram}.', 'weight unit', 'Each coin is only one ton.')]),
('kilometer','thousand meters','קילומטר','a unit of distance equal to one thousand meters',['inch','mile'],[
 ('The school is one {kilometer} away.','thousand meters','The school is one inch away.'),
 ('We ran ten {kilometer} this morning.','thousand meters','We ran ten inch this morning.'),
 ('The road is five {kilometer} long.','thousand meters','The road is five mile long.')]),
('millimeter','hair','מילימטר','a very small unit of length, one thousandth of a meter',['kilometer','yard'],[
 ('The rain was two {millimeter} deep.','hair','The rain was two kilometer deep.'),
 ('The wire is one {millimeter} thick.','hair','The wire is one yard thick.'),
 ('He missed the target by a {millimeter}.','hair','He missed the target by a yard.')]),
('liter','unit of liquid','ליטר','a unit for measuring liquid',['gram','meter'],[
 ('She drinks one {liter} of water a day.', 'quart', 'She drinks one gram of water a day.'),
 ('The bottle holds one {liter}.','quart','The bottle holds one meter.'),
 ('Pour a {liter} of milk into the pot.','quart','Pour a gram of milk into the pot.')]),
('locally','in the area','מקומית','in or near the place where you live',['globally','rarely'],[
 ('We buy our food {locally}.','nearby','We buy our food globally.'),
 ('The beer is made {locally}.','nearby','The beer is made rarely.'),
 ('She shops {locally} every week.','nearby','She shops globally every week.')]),
('genetically','by genes','גנטית','in a way that is connected to genes',['socially','freely'],[
 ('The twins are {genetically} the same.', 'gene-wise', 'The twins are socially the same.'),
 ('The plant is {genetically} changed.', 'gene-wise', 'The plant is freely changed.'),
 ('Some illnesses are {genetically} passed on.', 'gene-wise', 'Some illnesses are socially passed on.')]),
('economically','in money terms','כלכלית','in a way that is related to money and trade',['politically','sadly'],[
 ('The town is {economically} weak.','money-wise','The town is politically weak.'),
 ('The plan is {economically} smart.','money-wise','The plan is sadly smart.'),
 ('They are {economically} strong now.','money-wise','They are politically strong now.')]),
('ecological','of nature and life','אקולוגי','related to the way living things connect with their place',['economic','legal'],[
 ('The oil spill was one {ecological} disaster.', 'environmental', 'The oil spill was one legal disaster.'),
 ('She studies {ecological} balance.', 'environmental', 'She studies legal balance.'),
 ('The farm uses {ecological} methods.', 'environmental', 'The farm uses economic methods.')]),
]
build(W,'scripts/packBatch138.json')
