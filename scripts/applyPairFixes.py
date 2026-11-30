# Hand fixes for Meaning paraphrase texts (pair[0]) where a mechanical everyday substitution read badly.
# Format: (batch, old pair[0] text, new pair[0] text). Run before re-applying batches.
import json,sys
FIX=[
(16,"He breathed fully.","He breathed from deep in his chest."),
(16,"They are badly in debt.","They owe a huge amount of money."),
(16,"The plan in the end failed.","The plan failed in the end."),
(16,"He in the end agreed to help.","In the end, he agreed to help."),
(16,"Some people are by nature shy.","Some people are shy by nature."),
(16,"She smiled easily.","She smiled without trying."),
(16,"I was at first afraid of dogs.","At first, I was afraid of dogs."),
(16,"The plan at first seemed easy.","At first, the plan seemed easy."),
(16,"Prices were at first low.","At first, prices were low."),
(16,"The phone all the time rings.","The phone rings all the time."),
(16,"He all the time checks his email.","He checks his email all the time."),
(16,"The sky bit by bit cleared.","The sky cleared bit by bit."),
(16,"Prices bit by bit rose.","Prices rose bit by bit."),
(16,"She bit by bit got better.","She got better bit by bit."),
(16,"We now and then eat out.","We eat out now and then."),
(16,"He now and then visits.","He visits now and then."),
(16,"It now and then rains in July.","It rains now and then in July."),
(16,"She is recently appointed.","She was appointed recently."),
(19,"She is at fault of theft.","She is to blame for the theft."),
(19,"Looks are less important to skill.","Looks are less important than skill."),
(21,"The player of music tuned her guitar.","The performer tuned her guitar."),
(21,"He wants to be a music player.","He wants to play music for a living."),
(22,"The illness can keep him to bed.","The illness can keep him in bed."),
(24,"It was a honourable act.","It was an honourable act."),
(24,"She had a honourable aim.","She had an honourable aim."),
(24,"He is a honourable man.","He is an honourable man."),
(24,"Actors learn by heart their lines.","Actors learn their lines by heart."),
(24,"I tried to learn by heart the poem.","I tried to learn the poem by heart."),
(24,"You must learn by heart the code.","You must learn the code by heart."),
(24,"The road is in part closed.","The road is closed in part."),
(24,"She was in part right.","She was right in part."),
(24,"The bridge in part collapsed.","The bridge collapsed in part."),
(24,"He by chance opened a book.","He opened a book by chance."),
(24,"Children play in the not deep end.","Children play in the end where it is not deep."),
(24,"The story is only invented.","The story is entirely made up."),
(18,"Shortly later, it began to rain.","A little later, it began to rain."),
]
for n,old,new in FIX:
    f=f'scripts/packBatch{n}.json'; d=json.load(open(f)); hit=0
    for e in d:
        for p in e['pairs']:
            if p[0]==old: p[0]=new; hit+=1
    if hit==0 and not any(p[0]==new for e in d for p in e['pairs']): print('MISS',n,old)
    json.dump(d,open(f,'w'),ensure_ascii=False,indent=1)
