/* Each local turn has weight 1, each crossing weight z. All polynomials are
   in z. Evaluate per crossing count via integer coefficient comparison.
   Geometric ports a,b,c,d are NW,NE,SW,SE (row-major). */
const add=(a,b,s=1)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+s*(b[i]||0));
const mul=(a,b)=>{
 const r=Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];
 return r;
};
const power=(a,l)=>Array(l).fill(a).reduce(mul,[1]);
let all=0, endpoint=0, checked=0, checkedEnd=0;
function test(lens) {
 let n=lens.reduce((x,y)=>x+y), counts=Array.from({length:4},()=>Array(n+1).fill(0));
 let idx=0, edges=[];
 for (const l of lens) {
   if(idx>0)edges.push([prevL,4*idx],[4*idx-1,4*(idx+l)-3]);
   var prevL=4*idx+2;
   for(let j=idx+1;j<idx+l;j++)edges.push([4*j-3,4*j],[4*j-1,4*j+2]);
   idx+=l;
 }
 const parent=new Int32Array(4*n), topR=lens[0]*4-3, botR=4*n-1;
 function find(i){while(parent[i]!==i)i=parent[i];return i}
 function merge(a,b){parent[find(a)]=find(b)}
 const masks=new Int32Array(3**n);
 for(let state=0;state<3**n;state++){
   let x=0;
   for(let i=0,j=state;i<n;i++,j=(j/3)|0){
     let a=4*i,t=1+j%3;
     if(t===3)x++;
     for(let q=0;q<4;q++)parent[a+q]=a+Math.min(q,q^t);
   }
   for(let k=0;k<edges.length;k++)merge(edges[k][0],edges[k][1]);
   let p=find(0),b=find(prevL);
   if(p===b){counts[0][x]++;masks[state]=-1;continue}
   counts[p===find(topR)?1:2][x]++;
   if(![find(topR),find(botR)].includes(b))throw Error("bad port");
   for(let i=0;i<n;i++){
     let f=false,g=false;
     for(let k=0;k<4;k++){
       let v=find(i*4+k);
       if(v===p)f=true;
       if(v===b)g=true;
     }
     if(f&&g){masks[state]|=1<<i}
   }
   if(masks[state]) counts[3][x]++;
 }
 // Look up every allowed alternative at each vertex, checking whether
 // transmission becomes reflection. Test the crossing-free law separately.
 for(let state=0;state<masks.length;state++){
   let mirrors=true;
   for(let j=state;j;j=Math.floor(j/3)) if(j%3===2){mirrors=false;break}
   all++; if(mirrors)endpoint++;
   if(masks[state]<0)continue;
   for(let i=0,step=1;i<n;i++,step*=3){
     const old=Math.floor(state/step)%3, base=state-old*step;
     const turns=masks[base]<0||masks[base+step]<0;
     const piv=turns||masks[base+2*step]<0;
     const meet=!!(masks[state]&(1<<i));
     if(meet!==piv || (mirrors && meet!==turns))throw Error("pivotality "+[lens,state,i]);
     checked++; if(mirrors)checkedEnd++;
   }
 }
 let Q=[1],D=[1],S=[0],tot=power([2,1],n);
 for(let l of lens){
   let A=power([1,1],l), H=A.map((v,i)=>i%2?0:v),X=add(A,H,-1),V=add(power([2,1],l),A,-1);
   S=add(mul(S,add(V,X)),mul(Q,H));
   D=mul(D,add(V,X,-1));Q=mul(Q,add(V,X));
 }
 let V=add(Q,D).map(v=>v/2),X=add(Q,V,-1),ref=[V,add(tot,Q,-1),X,add(X,S)];
 if(JSON.stringify(counts)!==JSON.stringify(ref))throw Error("failed on "+lens);
}
let N=0,T=0;
for(let n=1;n<=9;n++) {
 for(let mask=0;mask<2**(n-1);mask++){
   let a=[1];
   for(let j=0;j<n-1;j++) if(mask&(1<<j))a.push(1);else a[a.length-1]++;
   test(a);N++;T+=3**n;
 }
 console.log(n,"vertices reached, cumulative:",N,"diagrams",T,"assignments");
}


console.log({all,endpoint,checked,checkedEnd});
console.log("PASS: coefficient identities and vertex-by-vertex pivotality");
