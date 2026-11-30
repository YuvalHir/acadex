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
