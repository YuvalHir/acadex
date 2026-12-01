import sys;sys.path.insert(0,'scripts/authoring')
from mk2 import build
W=[
('wipe','clean by rubbing','לנגב','to clean something by rubbing it with a cloth',['paint','break'],[
 ('Please {wipe} the table after dinner.','clean','Please paint the table after dinner.'),
 ('She will {wipe} the board with a cloth.','clean','She will break the board with a cloth.'),
 ('I always {wipe} my glasses before reading.','clean','I always break my glasses before reading.')]),
('gaze','look for a long time','לבהות','to look at something steadily for a long time',['hurry','shout'],[
 ('They {gaze} at the stars every night.','stare','They shout at the stars every night.'),
 ('She likes to {gaze} out of the window.','stare','She likes to hurry out of the window.'),
 ('The children {gaze} at the cake.','stare','The children shout at the cake.')]),
('fade','lose color or strength','לדהות','to slowly become weaker, paler or less clear',['grow','shine'],[
 ('The colors will {fade} in the sun.','lose color','The colors will grow in the sun.'),
 ('The sound began to {fade} slowly.','get weaker','The sound began to grow slowly.'),
 ('Old photos {fade} over the years.','lose color','Old photos shine over the years.')]),
('stir','mix with a spoon','לערבב','to move a liquid around with a spoon',['pour','taste'],[
 ('Please {stir} the soup now.','mix','Please pour the soup now.'),
 ('He will {stir} the tea slowly.','mix','He will taste the tea slowly.'),
 ('You should {stir} the paint first.','mix','You should pour the paint first.')]),
('swear','promise with an oath','להישבע','to make a serious promise that you are telling the truth',['guess','doubt'],[
 ('I {swear} that I did not take it.','promise','I guess that I did not take it.'),
 ('Witnesses must {swear} to tell the truth.','promise','Witnesses must doubt to tell the truth.'),
 ('She will {swear} by the flag.','promise','She will doubt by the flag.')]),
('summarize','give the main points','לסכם','to give only the main points of something',['expand','copy'],[
 ('Please {summarize} the story in two lines.','shorten','Please expand the story in two lines.'),
 ('Can you {summarize} the meeting for me?','shorten','Can you expand the meeting for me?'),
 ('We had to {summarize} the whole book.','shorten','We had to copy the whole book.')]),
('revise','check and improve','לתקן','to read something again and change it to make it better',['ignore','finish'],[
 ('I need to {revise} my essay tonight.','improve','I need to ignore my essay tonight.'),
 ('Students {revise} before every exam.','study again','Students ignore before every exam.'),
 ('She will {revise} the plan next week.','improve','She will ignore the plan next week.')]),
('snap','break with a sharp sound','להישבר','to break suddenly with a sharp sound',['bend','melt'],[
 ('The branch will {snap} under his weight.','break','The branch will melt under his weight.'),
 ('Do not {snap} the pencil in half.','break','Do not bend the pencil in half.'),
 ('The rope may {snap} if you pull hard.','break','The rope may melt if you pull hard.')]),
]
build(W,'scripts/packBatch129.json')
