/* Shared rookie pricing and secondary-market salary floors. */
const Integration3411=(()=>{
 const F=typeof module!=='undefined'?require('./finance340'):Finance340;
 function rookie(cap,year,slot,teams){return F.schedule({year,annual:Math.ceil(F.rookieTotal(cap,slot,teams)/4),term:4,guarantee:slot<=teams?1:.15,floors:Array.from({length:4},(_,i)=>F.min(cap,i))});}
 function depth(cap,year,p,price){let term=p.undrafted311?3:1,floors=Array.from({length:term},(_,i)=>F.min(cap,(p.experience||0)+i));return F.schedule({year,annual:Math.max(Math.round(price*1e6),Math.ceil(floors.reduce((a,b)=>a+b,0)/term)),term,guarantee:.15,bonusFraction:0,floors});}
 return {rookie,depth};})();
if(typeof module!=='undefined')module.exports=Integration3411;
else {
 rookieContract308=function(d){return Integration3411.rookie(Offseason3410.base(s,d.year),d.year,d.cursor+1,s.teams.length);};
 postContract311=function(p){let y=contractYear305();return Integration3411.depth(Offseason3410.base(s,y),y,p,postPrice311(p));};
}
