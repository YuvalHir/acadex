"""Applies reviewed language fixes to scripts/packBatchN.json (source of truth after review).
Each fix: batch, word, index, phrase (new per-sentence everyday) or full override of the substituted sentence.
Recorded in docs/LANGUAGE_REVIEW.md. Safe to re-run: it recomputes from the stored sentences."""
import json,re,sys
PHRASE=[
(77,'philosophy',0,'the big questions about life'),(77,'philosophy',1,'books on the big questions of life'),(77,'philosophy',2,'ideas about the big questions of life'),
(89,'biology',0,'the science of life'),(89,'biology',1,'the science of life'),(89,'biology',2,'life science'),
(89,'chemistry',0,'substance science'),(89,'chemistry',1,'substance science'),(89,'chemistry',2,'The science of substances'),
(90,'anthropology',0,'human cultures'),(90,'anthropology',1,'The study of human cultures'),(90,'anthropology',2,'human cultures'),
(90,'archaeology',0,'the study of ancient remains'),(90,'archaeology',2,'the study of ancient remains'),
(94,'ecology',0,'environmental science'),(94,'ecology',1,'environmental science'),(94,'ecology',2,'environmental science'),
(98,'genetics',0,'heredity'),(98,'genetics',1,'heredity research'),(98,'genetics',2,'heredity'),
(99,'linguistics',0,'the study of language'),(99,'linguistics',2,'the study of language'),
(99,'inclusion',0,'acceptance'),(99,'inclusion',1,'acceptance'),(99,'inclusion',2,'acceptance'),
(100,'mobility',0,'the ability to move'),
(100,'morality',0,'right and wrong'),(100,'morality',1,'moral sense'),(100,'morality',2,'right and wrong'),
(102,'physics',0,'the science of matter and energy'),(102,'physics',1,'the science of matter and energy'),(102,'physics',2,'matter-and-energy science'),
(104,'reproduction',1,'breeding'),(104,'separation',0,'time apart'),(104,'separation',2,'parting'),
(95,'enforcement',0,'policing'),(95,'enforcement',1,'policing'),
(96,'fertility',0,'richness'),(96,'fertility',1,'ability to have children'),
(84,'formation',0,'forming'),(84,'formation',1,'forming'),
(87,'participation',0,'involvement'),(87,'participation',2,'involvement'),
(79,'efficiency',0,'working ability'),(79,'efficiency',1,'performance'),
(47,'humor',0,'fun'),(106,'usage',0,'use'),(9,'eliminate',2,'remove'),(11,'pour',0,'tip'),(12,'trap',2,'hold'),(13,'activate',1,'enable'),(15,'translate',0,'render'),(9,'consult',1,'check'),(6,'embed',0,'fit'),(6,'characterize',1,'mark'),
]
OVERRIDE=[  # (batch, word, index, substituted sentence, flipped sentence or None)
(10,'accurate',0,'A correct scale is vital in a lab.',None),
(10,'extensive',None,None,None),
]
ART=[
(10,'extensive','an wide-ranging','a wide-ranging'),(10,'extraordinary','an very','a very'),(10,'awful','an very','a very'),
(10,'radical','a extreme','an extreme'),(10,'nervous','a anxious','an anxious'),
(12,'honest','an truthful','a truthful'),(12,'inner','an deep','a deep'),(12,'creative','a imaginative','an imaginative'),(12,'digital','a electronic','an electronic'),
(17,'arbitrary','An random','A random'),(10,'accurate','An correct','A correct'),
(98,'impact','strong strong','strong'),(14,'dare','How how can you you lie','How can you lie'),
]
def fix_article(before,phrase):
    m=re.search(r'(^|[\s(])(a|an)(\s+)$',before,re.I)
    if not m: return before
    vowel=bool(re.match(r'[aeiou]',phrase,re.I)) and not re.match(r'(uni|use|one|once|eu)',phrase,re.I)
    art='an' if vowel else 'a'
    if m.group(2)[0].isupper(): art=art.capitalize()
    return before[:m.start(2)]+art+m.group(3)
def load(n): return json.load(open(f'scripts/packBatch{n}.json'))
def save(n,js): json.dump(js,open(f'scripts/packBatch{n}.json','w'),indent=1,ensure_ascii=False)
batches={}
def get(n):
    if n not in batches: batches[n]=load(n)
    return batches[n]
for n,w,i,ph in PHRASE:
    js=get(n); e=next(x for x in js if x['word']==w)
    ev=e.get('everydays') or [e['everyday']]*3
    ev=list(ev); ev[i]=ph; e['everydays']=ev
    s=e['sentences'][i]
    m=re.search(r'\b'+re.escape(w)+r'\w*',s,re.I)
    assert m,(n,w,i,s)
    before=fix_article(s[:m.start()],ph)
    # keep sentence-initial capital
    text=before+ph+s[m.end():]
    if text[:1].islower(): text=text[:1].upper()+text[1:]
    e['pairs'][i][0]=text
for n,w,a,b in ART:
    js=get(n); e=next(x for x in js if x['word']==w)
    for pr in e['pairs']:
        for k in (0,1):
            pr[k]=pr[k].replace(a,b)
for n,js in batches.items(): save(n,js)
print('fixed batches',sorted(batches))
