# Rebuild everydays and Meaning paraphrase (pair[0]) for words whose mechanical everyday phrase did not fit the sentence.
# REWRITE: word -> (batch, everyday, [phrase for sentence 0, 1, 2]). Phrases are substituted for the target in the sentence.
import json,re,sys
sys.path.insert(0,'scripts')
from fixTargetInPairs import art
REWRITE={
'festival':(27,'event',['event']*3),
'essay':(27,'paper',['paper']*3),
'van':(27,'truck',['truck']*3),
'pen':(28,'ballpoint',['ballpoint']*3),
'bowl':(28,'dish',['dish']*3),
'mirror':(28,'looking glass',['looking glass']*3),
'roof':(28,'top',['top']*3),
'nose':(28,'sniffer',['sniffer']*3),
'sugar':(28,'sweetener',['sweetener']*3),
'chicken':(28,'hen',['hen','poultry','hen']),
'tower':(28,'high building',['lookout','high building','spire']),
'beer':(29,'ale',['ale']*3),
'cake':(29,'dessert',['dessert']*3),
'cap':(29,'hat',['hat']*3),
'sand':(29,'beach dust',['beach dust','dust','dust']),
'tube':(29,'pipe',['pipe']*3),
'guitar':(37,'acoustic',['acoustic', 'acoustic', 'acoustic']),
'piano':(37,'keyboard',['keyboard', 'keyboard', 'keyboard']),
'potato':(37,'spud',['spud', 'spud', 'spud']),
'flag':(37,'banner',['banner', 'banner', 'banner']),
'fence':(37,'railing',['railing', 'railing', 'railing']),
'harbor':(37,'port',['port', 'port', 'port']),
'jail':(37,'prison',['prison', 'prison', 'prison']),
'leather':(37,'cowhide',['cowhide', 'cowhide', 'cowhide']),
'curtain':(37,'drape',['drape', 'drape', 'drape']),
'stair':(37,'step',['step', 'step', 'step']),
'tongue':(37,'taster',['taster', 'taster', 'taster']),
'gentle':(37,'kind',['kind', 'kind', 'kind']),
'tender':(37,'soft',['soft', 'soft', 'soft']),
'cow':(38,'heifer',['heifer', 'heifer', 'heifer']),
'pig':(38,'hog',['hog', 'hog', 'hog']),
'sheep':(38,'ewe',['ewe', 'ewe', 'ewe']),
'rat':(38,'rodent',['rodent', 'rodent', 'rodent']),
'moon':(38,'natural satellite',['natural satellite', 'natural satellite', 'natural satellite']),
'belt':(38,'strap',['strap', 'strap', 'strap']),
'throat':(38,'windpipe',['windpipe', 'windpipe', 'windpipe']),
'stomach':(38,'belly',['belly', 'belly', 'belly']),
'shell':(38,'carapace',['carapace', 'conch', 'husk']),
'pipe':(38,'tube',['tube', 'tube', 'tube']),
'fool':(38,'idiot',['idiot', 'idiot', 'idiot']),
'stranger':(38,'unknown person',['unknown person', 'unknown person', 'unknown person']),
'athlete':(38,'sportsperson',['sportsperson', 'sportsperson', 'sportsperson']),
'mayor':(38,'city leader',['city leader', 'city leader', 'city leader']),
'poet':(38,'verse writer',['verse writer', 'verse writer', 'verse writer']),
'frequent':(35,'repeated',['repeated', 'common', 'repeated']),
'remote':(35,'far-off',['far-off', 'far-off', 'far-off']),
'mutual':(35,'shared',['shared', 'shared', 'shared']),
'barely':(35,'hardly',['hardly', 'hardly', 'hardly']),
'firmly':(35,'tightly',['tightly', 'strongly', 'hard']),
'quietly':(35,'softly',['softly', 'softly', 'silently']),
'violent':(35,'brutal',['brutal', 'fierce', 'aggressive']),
'impressive':(35,'excellent',['excellent', 'excellent', 'grand']),
'modify':(35,'adjust',['adjust', 'adjust', 'adjust']),
'assign':(35,'set',['set', 'post', 'give']),
'sail':(35,'travel',['travel', 'go boating', 'set off']),
'skirt':(36,'garment',['garment', 'garment', 'garment']),
'shelf':(36,'ledge',['ledge', 'ledge', 'ledge']),
'cheese':(36,'cheddar',['cheddar', 'cheddar', 'cheddar']),
'knife':(36,'blade',['blade', 'blade', 'blade']),
'castle':(36,'fortress',['fortress', 'fortress', 'fortress']),
'ocean':(36,'sea',['sea', 'sea', 'sea']),
'tent':(36,'canvas shelter',['canvas shelter', 'canvas shelter', 'canvas shelter']),
'rice':(36,'basmati',['basmati', 'basmati', 'basmati']),
'bell':(36,'chime',['chime', 'chime', 'chime']),
'envelope':(36,'mailer',['mailer', 'mailer', 'mailer']),
'carpet':(36,'rug',['rug', 'rug', 'rug']),
'coin':(36,'penny',['penny', 'penny', 'penny']),
'ugly':(36,'unattractive',['unattractive', 'unattractive', 'unattractive']),
'lazy':(36,'idle',['idle', 'idle', 'idle']),
'pale':(36,'washed-out',['washed-out', 'washed-out', 'washed-out']),
'wander':(36,'roam',['roam', 'roam', 'roam']),
'cough':(36,'hack',['hack', 'hack', 'hack']),
'laughter':(33,'giggles',['giggles']*3),
'trace':(33,'tiny sign',['sign','tiny sign','tiny sign']),
'whisper':(34,'speak very softly',['speak very softly','murmur','speak very softly']),
'innocent':(34,'not guilty',['not guilty','blameless','not guilty']),
'cinema':(30,'movie house',['movie house']*3),
'clinic':(30,'health centre',['health centre']*3),
'campus':(30,'college grounds',['college grounds','college site','college grounds']),
'bucket':(30,'pail',['pail']*3),
'barrel':(30,'cask',['cask']*3),
'bullet':(30,'round',['round']*3),
'arrow':(30,'dart',['dart']*3),
'chess':(30,'the game of kings',['the game of kings']*3),
'sword':(31,'blade',['blade']*3),
'stadium':(31,'sports ground',['sports ground']*3),
'robot':(31,'automaton',['automaton']*3),
'snake':(31,'serpent',['serpent']*3),
'rope':(31,'cord',['cord']*3),
'thumb':(31,'big finger',['big finger']*3),
'wheat':(31,'grain',['grain']*3),
'recipe':(31,'cooking guide',['cooking guide']*3),
'wing':(32,'limb',['limb','side part','limb']),
'gate':(32,'entrance',['entrance']*3),
'crew':(32,'team',['team']*3),
'vegetable':(32,'garden crop',['garden crop']*3),
}
def main():
    done=set()
    for w,(n,ev,ph) in REWRITE.items():
        f=f'scripts/packBatch{n}.json'; d=json.load(open(f))
        for e in d:
            if e['word']!=w: continue
            e['everyday']=ev; e['everydays']=list(ph)
            for i,s in enumerate(e['sentences']):
                m=re.search(r'\b'+re.escape(w)+r'\b',s,re.I)
                assert m,(w,s)
                t=s[:m.start()]+ph[i]+s[m.end():]
                e['pairs'][i][0]=art(t[:1].upper()+t[1:] if m.start()==0 else t)
            done.add(w)
        json.dump(d,open(f,'w'),ensure_ascii=False,indent=1)
    print('rewrote',len(done),'of',len(REWRITE))
if __name__=='__main__': main()
