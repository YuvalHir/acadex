import json,re
def build(W,out):
    res=[]
    for w,ev,he,pm,dec,rows in W:
        ss=[];pr=[];evs=[]
        for t,e,flip in rows:
            ss.append(re.sub(r'\{(.*?)\}',r'\1',t)); evs.append(e)
            pr.append([re.sub(r'\{(.*?)\}',e,t),flip])
        res.append({"word":w,"sentences":ss,"plainMeaning":pm,"everyday":ev,"everydays":evs,"hebrew":he,"decoys":dec,"pairs":pr})
    json.dump(res,open(out,'w'),indent=1,ensure_ascii=False)
