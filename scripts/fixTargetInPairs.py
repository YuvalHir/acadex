# Replace the target word inside Meaning pair text (pair[0]/pair[1]) with that sentence's everyday phrase.
import json,os,re,sys
def vowel(w): return bool(re.match(r'[aeiou]',w,re.I)) and not re.match(r'(uni|use|eu|one)',w,re.I)
def art(s):
    def f(m):
        a,w=m.group(1),m.group(2)
        want='an' if vowel(w) else 'a'
        if a.lower()==want: return m.group(0)
        out=want.capitalize() if a[0].isupper() else want
        return out+' '+w
    return re.sub(r'\b(a|an|A|An)\s+([A-Za-z\'-]+)',f,s)
changed=0
if __name__!="__main__": sys.argv=[0,1,0]
for n in range(int(sys.argv[1]),int(sys.argv[2])+1):
    f=f'scripts/packBatch{n}.json'
    if not os.path.exists(f): continue
    d=json.load(open(f))
    for e in d:
        w=e['word']; ev=e.get('everydays') or [e['everyday']]*3
        for i,p in enumerate(e['pairs']):
            for j in (0,1):
                if re.search(r'\b'+re.escape(w)+r'\b',p[j],re.I):
                    phrase=ev[i] if i<len(ev) else e['everyday']
                    def rep(m):
                        t=m.group(0)
                        return phrase.capitalize() if t[0].isupper() and m.start()==0 else phrase
                    p[j]=art(re.sub(r'\b'+re.escape(w)+r'\b',rep,p[j],flags=re.I)); changed+=1
    json.dump(d,open(f,'w'),ensure_ascii=False,indent=1)
print('changed',changed)
