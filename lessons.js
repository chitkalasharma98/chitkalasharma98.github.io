// Swara codes: S R G M P D N, T = upper Sa, "," = hold the previous swara longer.
(()=>{
const D="SRGMPDNT";
// Apply a degree pattern going up 5 times, then mirrored coming down
const move=(pats,n=5)=>[1,-1].flatMap(dir=>[...Array(n).keys()].flatMap(k=>pats.map(p=>
  p.replace(/\d/g,d=>D[dir>0?+d+k:7-(+d+k)]))));
const lines=s=>s.split(" ");
const dbl=s=>s.replace(/./g,"$&$&");
const sarali=[
"SRGMPDNT TNDPMGRS",
"SRSRSRGM SRGMPDNT TNTNTNDP TNDPMGRS",
"SRGSRGSR SRGMPDNT TNDTNDTN TNDPMGRS",
"SRGMSRGM SRGMPDNT TNDPTNDP TNDPMGRS",
"SRGMP,SR SRGMPDNT TNDPM,TN TNDPMGRS",
"SRGMPDSR SRGMPDNT TNDPMGTN TNDPMGRS",
"SRGMPDN, SRGMPDNT TNDPMGR, TNDPMGRS",
"SRGMPMGR SRGMPDNT TNDPMPDN TNDPMGRS",
"SRGMPMDP SRGMPDNT TNDPMPGM TNDPMGRS",
"SRGMP,GM P,,,P,,, GMPDNDPM GMPGMGRS",
"T,NDN,DP D,PMP,P, GMPDNDPM GMPGMGRS",
"TTNDNNDP DDPMP,P, GMPDNDPM GMPGMGRS",
"SRGRG,GM PMP,DPD, MPDPDNDP MPDPMGRS",
"SRGMP,P, DDP,MMP, DNT,TNDP TNDPMGRS"].map(lines);
const janta=[
["SRGMPDNT","TNDPMGRS"].map(dbl),
lines("SRGMRGMP GMPDMPDN PDNTTNDP NDPMDPMG PMGRMGRS").map(dbl),
...["0010010100112233","0011201200112233","0011221100112233","00,11,2200112233",
"0,01,12200112233","0001112200112233","0033221100112233"].map(p=>move([p]))];
window.LESSONS={
"Warm-up":[["SSS"],["SPTPS"]],
"Sarali varisai":sarali,
"Janta varisai":janta,
"Dhatu varisai":[move(["01021213","03210123"]),move(["03231201","02120123"])],
"Alankaram":["012321" +"01210123","0121010123","010123","01201012"+"3,","0120123",
  "01,2,0,12,3,3,","0123"].map(p=>move([p]))
};
window.ALANKARAM_NAMES=["Dhruva","Matya","Rupaka","Jhampa","Triputa","Ata","Eka"];
})();
