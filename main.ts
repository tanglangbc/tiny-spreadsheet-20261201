import fs from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR??"/input",Q=process.env.MAKEFUN_OUTPUT_DIR??"/output",u=void 0;
const e=c=>({e:c}),V1=e("#VALUE!"),NA=e("#N/A"),NM=e("#NUM!"),DV=e("#DIV/0!"),RF=e("#REF!");
const X=v=>v?.e,f=x=>isFinite(x)?x:NM;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([\w.]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function T(s){const o=[];let a=0;while(a<s.length){R.lastIndex=a;const m=R.exec(s);if(!m)break;a=R.lastIndex;
o.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[1,m[3].replaceAll("$","")]:m[4]?[2,m[4].toUpperCase()]:m[5]);}return o;}
const LV=["=<>","&","+-","*/","^",""];
function P(s){const t=T(s);let i=0;
const o=v=>t[i]===v;
const A=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]===0)return[0,x[1]];
if(x[0]===1){const p=x[1].split(":").map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);if(!p[1])return[1,...p[0]];return[2,...p[0],...p[1]];}
if(x[0]===2){if(o("(")){i++;const a=[];if(!o(")")){a.push(L(0));while(o(",")){i++;a.push(L(0));}}if(!o(")"))throw 0;i++;return[7,x[1],a];}
const w=x[1];return w==="TRUE"||w==="FALSE"?[0,w==="TRUE"]:[3,w];}
if(x==="("){const z=L(0);if(!o(")"))throw 0;i++;return z;}throw 0;};
const U=()=>{if(o("-")||o("+"))return[4,t[i++],U()];return A();};
const Y=()=>{let a=U();while(o("%")){i++;a=[5,0,a];}return a;};
const L=l=>{let a=l<5?L(l+1):Y();while(t[i]&&LV[l].includes(t[i][0])){a=[6,t[i++],a,L(l+1)];}return a;};
const r=L(0);if(i<t.length)throw 0;return r;}
function W(text){const at=new Map(),fm=[];
for(const ln of text.split("\n")){if(!ln)continue;const p=ln.split("\t"),rf=p[0],d=p[1],c=rf.charCodeAt(0)-64,r=+rf.slice(1),o=d[0]==="=",z={rf,c,r,o,v:u};
if(o){z.a=P(d.slice(1));fm.push(z);}else z.v=J(d);at.set(r*32+c,z);}
for(const g of fm){const d=[];const w=n=>{if(n[0]===1){const x=at.get(n[2]*32+n[1]);if(x&&x.o)d.push(x);}
else if(n[0]===2){for(const x of fm)if(x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4])d.push(x);}
else if(n[0]===7)for(const a of n[2])w(a);else if(n[0]>3){w(n[2]);if(n[0]===6)w(n[3]);}};w(g.a);g.d=d;}
const ci=new Set();let T=0;for(const g of fm){T++;const q=[...g.d];while(q.length){const x=q.pop();if(x===g){ci.add(g);break;}if(x.m!==T){x.m=T;q.push(...x.d);}}}
const val=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.o)return x.v;
if(ci.has(x))return e("#CIRC!");if(x.v===u){x.v=ev(x.a);if(x.v===null)x.v=0;}return x.v;};
const _n=v=>typeof v=="number",_s=v=>typeof v=="string",_b=v=>typeof v=="boolean";
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>_n(v)?v:v===null?0:X(v)?v:_b(v)?v?1:0:(m=>m?m[2]==="%"?+m[1]/100:+m[1]:V1)(NT.exec(v));
const M=v=>_s(v)?v:v===null?"":X(v)?v:_b(v)?v?"TRUE":"FALSE":""+ +v.toPrecision(15);
const B=v=>_b(v)?v:X(v)?v:v===null?false:_n(v)?v!==0:(k=>k==="TRUE"?true:k==="FALSE"?false:V1)(v.toUpperCase());
const rk=v=>_n(v)?0:_s(v)?1:2;
const O=(a,b)=>{if(a===null)a=_n(b)?0:_s(b)?"":false;if(b===null)b=_n(a)?0:_s(a)?"":false;
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q)){if(X(v))return v;if(_n(v))o.push(v);}}else{const v=N(ev(x));if(X(v))return v;o.push(v);}}return o;};
const lk=(v,ls,t)=>{let g=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||X(x)||rk(x)!==rk(v))continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)g=k;else break;}return g;};
const wh=v=>X(v)?v:Math.trunc(v),ct=(a,l,h)=>a.length>=l&&a.length<=h,wi=(a,i)=>wh(N(ev(a[i])));
function sd(a,l){if(!ct(a,1,2))return V1;const t=M(ev(a[0]));if(X(t))return t;const n=a.length===2?wi(a,1):1;if(X(n))return n;if(n<0)return V1;return l?t.slice(0,n):n===0?"":t.slice(-n);}
function pt(a,k){if(!ct(a,1,1))return V1;let n=N(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NM;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const ag=a=>{const x=ns(a);if(X(x))return x;return[x.reduce((s,v)=>s+v,0),x.length];};
const mm=(a,g)=>{const x=ns(a);if(X(x))return x;return x.reduce((m,v)=>g?v<m?v:m:v>m?v:m,x.length?x[0]:0);};
const FN={SUM(a){const r=ag(a);return X(r)?r:f(r[0]);},AVERAGE(a){const r=ag(a);if(X(r))return r;return r[1]?f(r[0]/r[1]):DV;},MIN:a=>mm(a,1),MAX:a=>mm(a,0),
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(_n(v))n++;}else{const v=ev(x);if(_n(v)||_b(v)||_s(v)&&!X(N(v)))n++;}}return n;},
IF(a){if(!ct(a,2,3))return V1;const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP(a){if(!ct(a,3,4))return V1;const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return V1;const c=wi(a,2);if(X(c))return c;const p=a.length===4?B(ev(a[3])):true;if(X(p))return p;if(c<1)return V1;if(c>q[3]-q[1]+1)return RF;const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return NA;return val(q[1]+c-1,q[2]+k);},
INDEX(a){if(!ct(a,2,3))return V1;const q=rc(a[0]);if(!q)return V1;let r=wi(a,1);if(X(r))return r;let c=1;if(a.length===3){c=wi(a,2);if(X(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return V1;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return val(q[1]+c-1,q[2]+r-1);},
MATCH(a){if(!ct(a,2,3))return V1;const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return V1;let t=1;if(a.length===3){t=wi(a,2);if(X(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1;},
CONCAT(a){let s="";for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=M(v);if(X(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN(a){if(!ct(a,1,1))return V1;const t=M(ev(a[0]));return X(t)?t:t.length;},
DATE(a){if(!ct(a,3,3))return V1;const p=a.map((_,i)=>wi(a,i));for(const v of p)if(X(v))return v;if(p[0]<1900||p[0]>9999)return NM;const s=(Date.UTC(p[0],p[1]-1,p[2])+2209161600000)/864e5;return s<61||s>2958465||s!==s?NM:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){if(op==="&"){const s=M(a);if(X(s))return s;const t=M(b);return X(t)?t:s+t;}
if("=<>".includes(op[0])){if(X(a))return a;if(X(b))return b;const o=O(a,b);return{"=":o===0,"<>":o!==0,"<":o<0,">":o>0,"<=":o<=0,">=":o>=0}[op];}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(op==="^"){if(x===0&&y===0)return NM;if(x===0&&y<0)return DV;const p=x**y;return p!==p?NM:f(p);}
if(op==="/")return y===0?DV:f(x/y);
return f(op==="+"?x+y:op==="-"?x-y:x*y);}
function ev(n){switch(n[0]){case 0:return n[1];case 1:return val(n[1],n[2]);case 2:return V1;case 3:return e("#NAME?");
case 4:{const v=ev(n[2]);if(n[1]==="+")return v;const x=N(v);return X(x)?x:-x;}
case 5:{const x=N(ev(n[2]));return X(x)?x:x/100;}
case 7:{const g=FN[n[1]];return!g?e("#NAME?"):g(n[2]);}
case 6:return bn(n[1],ev(n[2]),ev(n[3]));}}
return{fm,val};}
function J(s){return s[0]==="'"?s.slice(1):s==="TRUE"||s==="FALSE"?s==="TRUE":/^-?\d+(\.\d+)?$/.test(s)?+s:s;}
function Y(v){return X(v)?v.e:v===true||v===false?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):v===null?"0":""+v;}
for(const id of fs.readdirSync(I).sort()){const s=W(fs.readFileSync(I+"/"+id+"/workbook.txt","utf8"));fs.mkdirSync(Q+"/"+id,{recursive:true});fs.writeFileSync(Q+"/"+id+"/values.txt",s.fm.map(c=>c.rf+"\t"+Y(s.val(c.c,c.r))+"\n").join(""));}