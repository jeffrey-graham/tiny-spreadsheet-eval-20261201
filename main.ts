import f from'fs'
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
E='DIV/0!#VALUE!#REF!#NAME?#N/A#NUM!#CIRC!'.split('#').map(e=>({e:'#'+e})),
M=Math,T=v=>'nsb'.search((typeof v)[0]),X=i=>{throw E[i]??i},K=v=>(v?.e&&X(v),v),Z=x=>isFinite(x)?x:X(5),
Y=s=>(s=/^\$?([A-Z])\$?([1-9]\d{0,2})$/.exec(s))&&[parseInt(s[1],36)-9,+s[2]],D=s=>s>=61&&s<=2958465?s:X(5),
N=v=>T(v)==1?(v=/^\s*([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i.exec(v))?v[1]/(v[4]?100:1):X(1):+v,
S=v=>(K(v),!T(v)?+v.toPrecision(15)+'':T(v)==2?v?'TRUE':'FALSE':v??''),
B=v=>T(v)==1?/^(true|false)$/i.test(v)?/t/i.test(v):X(1):!!v,
C=(a,b,x)=>(a??=[0,'',!1][T(b)],b??=[0,'',!1][T(a)],x=T(a),x-T(b)||(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b)))
for(let d of f.readdirSync(I)){
let V=[],F=[],L=[],G=[],
c=([a,b,q,e],h=g,o=[])=>{for(;b<=e;b++)for(let x=a;x<=q;x++)o.push(h(b<<5|x));return o},
g=i=>{try{return i in V?V[i]:F[i]?V[i]=F[i]()??0:null}catch(e){return V[i]=e}},
W=n=>M.trunc(N(n())),
u=a=>a.flatMap(n=>n.q?c(n.q).filter(x=>(K(x),!T(x))):N(n())),
sm=x=>x.reduce((s,y)=>s+y,0),
l=(w,q,m,f=-1,k=0,o)=>{for(let x of c(q)){if(T(x)==T(w)){o=C(x,w);if(m){if(o*m>0)break;f=k}else if(!o)return k}k++}return f<0?X(4):f},
j=(z,a,b,s=S(a()),n=b?W(b):1)=>n<0?X(1):z?s.slice(0,n):n?s.slice(-n):'',
p=(a,k)=>+new Date((D(M.floor(N(a())))-25569)*864e5).toJSON().split(/\D/)[k],
H={
SUM:(...a)=>Z(sm(u(a))),AVERAGE:(...a)=>(a=u(a))+''?Z(sm(a)/a.length):X(0),
MIN:(...a)=>(a=u(a))+''?M.min(...a):0,MAX:(...a)=>(a=u(a))+''?M.max(...a):0,
COUNT:(...a)=>{let n=0,x;for(x of a)if(x.q)for(x of c(x.q))!T(x)&&n++;else try{if((x=x())!=null)N(x),n++}catch{}return n},
IF:(a,b,q=0)=>B(a())?b():q?q():!1,
VLOOKUP:(a,b,q,d=0,w=a()??X(4),[x,y,z,e]=b.q||X(1),i=W(q),m=!d||B(d()))=>i<1?X(1):i>z-x+1?X(2):K(g(y+l(w,[x,y,x,e],+m)<<5|x+i-1)),
INDEX:(a,b,q=0,[x,y,z,e]=a.q||X(1),i=W(b),k=q?W(q):1)=>(q||y==e&&z>x&&(k=i,i=1),i<1|k<1?X(1):i>e-y+1|k>z-x+1?X(2):K(g(y+i-1<<5|x+k-1))),
MATCH:(a,b,q=0,w=a()??X(4),e=b.q||X(1),t=q?M.sign(W(q)):1)=>e[1]!=e[3]&e[0]!=e[2]?X(4):l(w,e,t)+1,
CONCAT:(...a)=>a.map(x=>x.q?c(x.q).map(S).join(''):S(x())).join(''),
LEFT:(a,b=0)=>j(1,a,b),RIGHT:(a,b=0)=>j(0,a,b),LEN:a=>S(a()).length,
DATE:(y,m,k,a=W(y),b=W(m),q=W(k))=>a<1900|a>9999?X(5):D(Date.UTC(a,b-1,q)/864e5+25569),
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)
},
P=(s,r=[])=>{
let t=s.match(/"([^"]|"")*"|[\w.$]+|<>|[<>]=|\S/g),p=0,k,m=v=>t[p]==v&&++p,
a=(k=t[p++],q=[])=>{
if(k=='(')return k=e(),p++,k
if(k[0]=='"')return()=>k.slice(1,-1).replace(/""/g,'"')
if(+k>=0)return()=>+k
if(m('(')){
for(;!m(')');m(','))q.push(e())
let h=H[k=k.toUpperCase()],n=h?.length,x=q.length
return!h?()=>X(3):n&&(x<n|x>n+/[IFVC]/.test(k))?()=>X(1):()=>h(...q)
}
if(q=Y(k)){
let[i,j]=q,z=m(':'),[x,y]=z?Y(t[p++]):q,w=z?()=>X(1):()=>K(g(j<<5|i))
return r.push(w.q=[i<x?i:x,j<y?j:y,i>x?i:x,j>y?j:y]),w
}
try{return q=B(k),()=>q}catch{return()=>X(3)}
},
u=x=>m('-')?(x=u(),()=>-N(x())||0):m('+')?(x=u(),()=>x()):a(),
q=(x=u())=>{while(m('%')){let y=x;x=()=>N(y())/100}return x},
e=['^','*/','+-','&','<><=>='].reduce((n,o,i)=>(x=n())=>{
while(o.includes(t[p])){
let l=x,k=t[p++],y=n()
x=i==3?()=>S(l())+S(y()):i>3?()=>k.includes('<=>'[M.sign(C(l(),y()))+1]):(a=N(l()),b=N(y()))=>Z(k=='+'?a+b:k=='-'?a-b:k=='*'?a*b:k=='/'?b?a/b:X(0):!a&b<=0?X(b?0:5):a**b)
}
return x
},q)
return k=e(),k.r=r,k
}
for(let b of(''+f.readFileSync(`${I}/${d}/workbook.txt`)).split('\n'))if(b){
let[r,s]=b.split('\t'),[x,y]=Y(r),i=y<<5|x,t=s.slice(1)
s[0]=='='?(F[i]=P(t),L.push(i),G[i]=r):V[i]=s[0]=="'"?t:s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s
}
for(let s of L){let q=[],h=x=>F[x].r.some(e=>c(e,y=>y).some(w)),w=x=>F[x]&&(x==s||!q[x]&&(q[x]=1,h(x)));h(s)&&(V[s]=E[6])}
let o=`${O}/${d}`
f.mkdirSync(o,{recursive:!0})
f.writeFileSync(o+'/values.txt',L.map((i,w)=>`${G[i]}\t${(w=g(i)).e||(T(w)==2?S(w):JSON.stringify(w))}\n`).join(''))
}
