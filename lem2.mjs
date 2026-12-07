// Integer EGF recurrence: x = Σ a_k z^k/k!, x'' = -2 x^3.  (x^3)_k = Σ C(k,i) (x^2)_i a_{k-i}, (x^2)_k = Σ C(k,i) a_i a_{k-i}
const MAX = 2001;
const a = new Array(MAX+1).fill(0n); a[1]=1n;
const s2 = new Array(MAX+1).fill(0n);
function binomRow(k){ const row=new Array(k+1); row[0]=1n; for(let i=1;i<=k;i++) row[i]=row[i-1]*BigInt(k-i+1)/BigInt(i); return row; }
for(let k=0;k+2<=MAX;k++){
  const C=binomRow(k);
  // s2[k] needs a up to k (known)
  let t=0n; for(let i=1;i<k;i++){ if(a[i]===0n||a[k-i]===0n) continue; t+=C[i]*a[i]*a[k-i]; } s2[k]=t;
  let u=0n; for(let i=2;i<k;i++){ if(s2[i]===0n||a[k-i]===0n) continue; u+=C[i]*s2[i]*a[k-i]; }
  a[k+2]=-2n*u;
}
console.error([1,5,9,13].map(k=>a[k].toString()));
const primes=[]; { const N=6000, s=new Uint8Array(N+1); for(let i=2;i<=N;i++){ if(!s[i]){primes.push(i); for(let j=i*i;j<=N;j+=i)s[j]=1;} } }
function log10big(x){ const s=(x<0n?-x:x).toString(); return (s.length-1)+Math.log10(Number(s.slice(0,17))/1e16); }
const out={};
for(let n=1;n<=MAX;n+=4){
  let x=a[n]<0n?-a[n]:a[n]; const ex={};
  for(const p of primes){ if(p>n && p%4===3) break; if(p%4===1 && p<6000){ if(x%BigInt(p)===0n){ ex[p]=0; let y=x; while(y%BigInt(p)===0n){y/=BigInt(p);ex[p]++;} } continue; }
    const P=BigInt(p); let e=0; while(x%P===0n){x/=P;e++;} if(e) ex[p]=e; }
  out[n]={ log10:+log10big(a[n]).toFixed(6), sign:a[n]<0n?-1:1, ex };
}
// small A_n exact for Gram widget
const small={}; for(let n=1;n<=125;n+=4) small[n]=a[n].toString();
import {writeFileSync} from 'fs';
writeFileSync('lemniscate.json', JSON.stringify({maxN:MAX, small, data:out}));
console.error('bytes', JSON.stringify({maxN:MAX,small,data:out}).length, 'A2001 digits', a[2001].toString().length-1);
