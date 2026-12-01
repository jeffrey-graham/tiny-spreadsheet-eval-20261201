import f from'fs'
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,E='DIV/0!#VALUE!#REF!#NAME?#N/A#NUM!#CIRC!'.split`#`,M=Math,T=v=>'nsb'.search((typeof v)[0]),X=i=>{throw[i]},Z=x=>isFinite(x)?x:X(5),D=s=>s>=61&s<=2958465?s:X(5),
Y=s=>(s=s.match(/^\$?([A-Z])\$?([1-9]\d{0,2})$/))&&[parseInt(s[1],36),+s[2]],N=(v,s)=>T(v)-1?+v:/^[^xbo]*\d[^xbo]*$/i.test(s=v.replace(/%\s*$/,''))&&+s==+s?s/100**(s<v):X(1),
S=v=>T(v)?T(v)>1?v?'TRUE':'FALSE':v??'':+v.toPrecision(15)+'',B=(v,x=1)=>T(v)-1?!!v:/^(true|false)$/i.test(v)?!v[4]:X(x),C=(a,b,d=[0,'',!1])=>(a??=d[T(b)],b??=d[T(a)],d=T(a),d-T(b)||(d-1||(d=s=>s.toLowerCase(),a=d(a),b=d(b)),(a>b)-(a<b)))
f.readdirSync(I).map(d=>{let V=[],F=[],o=O+'/'+d,W=n=>n?M.trunc(N(n())):1,
c=([a,b,q,e],k,o=[],x)=>{for(;b<=e;b++)for(x=a;x<=q;x++)o.push(k>1?b<<6|x:g(b<<6|x,k));return o},
g=(i,k,v)=>{try{v=V[i]??=F[i]?F[i]()??0:null}catch(e){v=V[i]=e}return k||!v?.pop?v:X(+v)},
z=(f,e=0)=>(...a)=>(a=a.flatMap(n=>n.q?c(n.q).filter(x=>!T(x)):N(n())))+''?(f?f(...a):Z(a.reduce((s,y)=>s+y)))/a.length**e:e?X(0):0,
l=(w,q,m,f=-1)=>(c(q,1).every((x,k)=>T(x)-T(w)||((x=C(x,w),!x|x*m<0)?(f=k,m):!m)),~f?f:X(4)),
j=z=>(a,b=0,s=S(a()),n=W(b))=>n<0?X(1):n?s.slice(...z?[0,n]:[-n]):'',p=k=>a=>+new Date((D(W(a))-25569)*864e5).toJSON().split(/\D/)[k],
H={SUM:z(),AVERAGE:z(0,1),MIN:z(M.min),MAX:z(M.max),IF:(a,b,q=!1)=>B(a())?b():q&&q(),LEFT:j(1),RIGHT:j(0),LEN:a=>S(a()).length,YEAR:p(0),MONTH:p(1),DAY:p(2),
COUNT:(...a)=>a.reduce((n,x)=>{try{x.q?c(x.q,1).map(y=>n+=!T(y)):~T(x=x())&&(N(x),n++)}catch{}return n},0),
VLOOKUP:(a,b,q,d=0,w=a()??X(4),[x,y,z,e]=b.q||X(1),i=W(q),m=!d||B(d()))=>i<1?X(1):i>z-x+1?X(2):g(y+l(w,[x,y,x,e],m)<<6|x+i-1),
INDEX:(a,b,q=0,[x,y,z,e]=a.q||X(1),i=W(b),k=W(q))=>(q||y-e||(k=i,i=1),i<1|k<1?X(1):i>e-y+1|k>z-x+1?X(2):g(y+i-1<<6|x+k-1)),
MATCH:(a,b,q=0,w=a()??X(4),e=b.q||X(1),t=W(q))=>e[1]-e[3]&&e[0]-e[2]?X(4):l(w,e,t)+1,
CONCAT:(...a)=>a.flatMap(x=>x.q?c(x.q):x()).map(S).join(''),DATE:(y,m,k,a=W(y),b=W(m),q=W(k))=>a<1900|a>9999?X(5):D(Date.UTC(a,b-1,q)/864e5+25569)},
P=(s,r=[],p=0,t=s.match(/"([^"]|"")*"|[\w.$]+|<>|[<>]=|\S/g),m=v=>t[p]==v&&++p,
a=(k=t[p++],q=[])=>{if(k=='(')return k=e(),p++,k;if(m('(')){for(;!m(')');m(','))q.push(e());return(h=H[k=k.toUpperCase()],n=h?.length,x=q.length-n)=>h?n&&(0>x|x>/[IFVC]/.test(k))?X(1):h(...q):X(3)}if(q=Y(k)){let[i,j]=q,z=m(':'),[x,y]=z?Y(t[p++]):q,w=()=>z?X(1):g(j<<6|i);return r.push(...c(w.q=[i<x?i:x,j<y?j:y,i>x?i:x,j>y?j:y],2)),w}return()=>k[0]=='"'?k.slice(1,-1).replace(/""/g,'"'):+k>=0?+k:B(k,3)},
u=x=>m('-')?(x=u(),()=>-N(x())):m('+')?(x=u(),()=>x()):a(),q=(x=u())=>m('%')?q(()=>N(x())/100):x,
e='^ */ +- & <><=>='.split` `.reduce((n,o,i)=>(x=n())=>{while(o.includes(t[p])){let l=x,k=t[p++],y=n();x=i>3?()=>k.includes('<<=>>'[C(l(),y())+2]):i>2?()=>S(l())+S(y()):(a=N(l()),b=N(y()))=>Z(i>1?k<'-'?a+b:a-b:i?k<'/'?a*b:b?a/b:X(0):!a&b<=0?X(b?0:5):a**b)}return x},q))=>(p=e(),p.r=r,p)
;(''+f.readFileSync(I+'/'+d+'/workbook.txt')).replace(/(.+)\t(.*)/g,(_,r,s)=>{let[x,y]=Y(r),i=y<<6|x,t=s.slice(1);s[0]=='='?(F[i]=P(t)).k=r:V[i]=s[0]=="'"?t:s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s})
F.map((_,s,a,q=[],h=x=>F[x]?.r.some(y=>y==s||!q[y]&&(q[y]=1,h(y))))=>h(s)&&(V[s]=[6]))
f.mkdirSync(o,{recursive:!0});f.writeFileSync(o+'/values.txt',F.map((r,i,w)=>`${r.k}\t${(w=g(i,1)).pop?'#'+E[w]:T(w)>1?S(w):JSON.stringify(w)}\n`).join(''))})