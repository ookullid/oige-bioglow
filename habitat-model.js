/* KITA 3.0 habitat planner v1.0 – evidence coverage, not ecological effectiveness. */
(function(root){
'use strict';
const MONTHS=[3,4,5,6,7,8,9,10], GROUPS=['bumblebee','solitary_bee','butterfly','hoverfly'];
const RESOURCE_IDS=['N01','N02','N03','W01','W02','W03','L01','L02','H01','H02','H03'];
// Narrow, conservative intervention targets. No automatic claims about actual occupancy.
const MANAGEMENT={A05:['H02'],A06:['N01'],A07:['N02','W02'],A08:['W01'],A09:['L02'],A10:['H03']};
const norm=x=>String(x||'').trim().toLowerCase();
const validNum=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
const units=(x,m)=>validNum(x)&&x<=1000000&&Math.abs(x*m-Math.round(x*m))<1e-6?Math.round(x*m):null;
const unique=x=>[...new Set(x)];
const hasSource=x=>Array.isArray(x)&&x.some(s=>typeof s?.url==='string'&&/^https:\/\//.test(s.url));
const plain=x=>x&&typeof x==='object'&&!Array.isArray(x);
const keyOK=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(x);
function assess(input={},deps={}){
 const db=deps.db||root.KITAPlantDB,gardenModel=deps.gardenModel||root.KITAGardenModel;
 if(!db?.find||!gardenModel?.analyse)return {available:false,reason:'missing_models'};
 const inventory=Array.isArray(input.names)?input.names:[];
 const garden=gardenModel.analyse(inventory,db,deps.resolve);
 const complete=input.inventoryComplete===true&&Array.isArray(input.names);
 const evidence={};
 for(const m of MONTHS){
  const row=garden.season.find(r=>r.month===m);
  evidence['month:'+m]=row?.status==='documented'?'documented':complete&&row?.status!=='uncertain'?'gap':'unknown';
  for(const g of GROUPS){
   const found=garden.groupRows.find(r=>r.group===g)?.months.includes(m);
   // No documented association is not evidence that the resource is biologically absent.
   const uncertain=garden.eligible.some(p=>!p.bloom.length||(p.bloom.includes(m)&&!p.visitors.includes(g)));
   evidence['pair:'+g+':'+m]=found?'documented':complete&&!uncertain?'gap':'unknown';
  }
 }
 for(const id of RESOURCE_IDS){
  const v=input.resources?.[id];
  evidence[id]=v==='present'?'documented':v==='absent'?'gap':'unknown';
 }
 return {available:true,evidence,inventoryComplete:complete,garden,warning:'gap means a documented coverage gap or user-reported absence, not ecological insufficiency'};
}
function plan(input={},deps={}){
 const base=assess(input,deps),actions=deps.actions||root.KITAHabitatActions,db=deps.db||root.KITAPlantDB,rec=deps.recommendations||root.KITARecommendations;
 if(!base.available||!actions?.find||!rec?.compareSite||!rec?.legacyBlock||!db?.restriction)return {available:false,reason:'missing_models'};
 const budget=units(input.budgetEur,100),area=units(input.areaM2,10000);
 if(budget===null||area===null)return {available:false,reason:'invalid_or_unknown_limits',baseline:base.evidence};
 if(!Array.isArray(input.zones)||!Array.isArray(input.candidates)||input.zones.length>100||input.candidates.length>150)return {available:false,reason:'invalid_or_oversized_input'};
 const zones=new Map();
 for(const z of input.zones){
  if(!plain(z)||!keyOK(z.id)||zones.has(z.id)||units(z.areaM2,10000)===null||!['new','existing'].includes(z.kind)||z.nonOverlappingConfirmed!==true)return {available:false,reason:'invalid_or_unconfirmed_zones'};
  zones.set(z.id,{...z,capacity:units(z.areaM2,10000)});
 }
 const idCounts=new Map();for(const c of input.candidates)idCounts.set(c?.id,(idCounts.get(c?.id)||0)+1);
 const existing=new Set(base.garden.entries.map(x=>norm(x.scientific||x.key)));
 const rejected=[],candidates=[];
 function reject(c,reason){rejected.push({id:c?.id??null,reason});}
 for(const c of input.candidates){
  if(!plain(c)||!keyOK(c.id)||idCounts.get(c.id)!==1){reject(c,'invalid_or_duplicate_id');continue;}
  const t=actions.find(c.actionId);
  if(!t||t.manualOnly){reject(c,'manual_or_unknown_action');continue;}
  if(c.confirmed!==true||c.eligibilityConfirmed!==true||c.preservesExisting!==true){reject(c,'unconfirmed_conditions');continue;}
  if(c.conflicts!==undefined&&(!Array.isArray(c.conflicts)||c.conflicts.some(id=>!keyOK(id)||!idCounts.has(id)||id===c.id))){reject(c,'invalid_conflicts');continue;}
  const cost=units(c.costEur,100),space=units(c.areaM2,10000);
  if(cost===null||space===null){reject(c,'unknown_or_invalid_resources');continue;}
  const z=zones.get(c.zoneId);
  if(t.requiresZoneId&&(!z||z.kind!==(t.areaMode==='new_area'?'new':'existing')||space===0||space>z.capacity||z.protected===true)){reject(c,'invalid_or_protected_zone');continue;}
  if(!t.requiresZoneId&&(space!==0||c.zoneId!=null)){reject(c,'unexpected_area');continue;}
  if(cost>budget||space>area){reject(c,'exceeds_limits');continue;}
  let keys=[],species=null,sources=t.sourceIds.map(id=>actions.data.sources[id]);
  if(t.requiresPlantEvidence){
   const p=db.find(c.plant);
   if(!p||p.rank!=='species'||p.nativeEstonia!==true||!hasSource(p.nativeEvidence)||c.legalConfirmed!==true||[p.scientific,p.nameEt,...(p.aliases||[])].some(n=>db.restriction(n))||rec.legacyBlock(p,deps.legacy||{})||existing.has(norm(p.scientific))){reject(c,'plant_status_or_existing');continue;}
   const site=rec.settings(z.site||{});
   if(!site.light||!site.moisture||!site.nutrients||rec.compareSite(p,site).status!=='match'){reject(c,'unverified_site');continue;}
   species=p.scientific;
   sources.push(...p.nativeEvidence,...['light','moisture','nutrients'].flatMap(k=>p.evidence[k]||[]));
   if(t.id==='A04'){
    // v1.3 plant database has general host flags, not verified butterfly species pairs.
    // Accept only exact structured local host evidence stored in the plant record.
    const hosts=(p.ecology?.butterflyHostSpecies||[]);
    if(!Array.isArray(hosts)||!hosts.some(h=>typeof h==='string'&&h.trim())||!hasSource(p.evidence?.butterflyHostSpecies)){reject(c,'missing_species_specific_host_evidence');continue;}
    keys=['L01'];sources.push(...p.evidence.butterflyHostSpecies);
   }else{
    const bloom=hasSource(p.evidence?.floweringMonths)?(p.ecology?.floweringMonths||[]).filter(m=>MONTHS.includes(m)):[];
    const visitors=GROUPS.filter(g=>p.ecology?.flowerVisitors?.includes(g)&&hasSource(p.flowerVisitorEvidence?.[g]));
    if(!bloom.some(m=>t.targetMonths.includes(m))||!visitors.length){reject(c,'missing_local_flower_evidence');continue;}
    keys=[...bloom.map(m=>'month:'+m),...visitors.flatMap(g=>bloom.map(m=>'pair:'+g+':'+m))];
    sources.push(...p.evidence.floweringMonths,...visitors.flatMap(g=>p.flowerVisitorEvidence[g]));
   }
  }else{
   keys=(MANAGEMENT[t.id]||[]).filter(k=>c.confirmedTargets?.[k]===true);
   if(!keys.length){reject(c,'missing_target_confirmation');continue;}
  }
  const gaps=unique(keys.filter(k=>base.evidence[k]==='gap'));
  const uncertain=unique(keys.filter(k=>base.evidence[k]==='unknown'));
  if(!gaps.length){reject(c,'no_confirmed_gap');continue;}
  candidates.push({id:c.id,actionId:t.id,nameEt:t.nameEt,species,zoneId:c.zoneId??null,cost,space,gaps,uncertain,conflicts:c.conflicts||[],sources:unique(sources.filter(Boolean).map(s=>s.url)),conditionsEt:t.conditionsEt});
 }
 candidates.sort((a,b)=>a.id.localeCompare(b.id));
 const maxNodes=Number.isInteger(input.maxNodes)?Math.max(1,Math.min(150000,input.maxNodes)):50000;
 const maxActions=Number.isInteger(input.maxActions)?Math.max(0,Math.min(12,input.maxActions)):8;
 const initial={list:[],cost:0,space:0,keys:new Set(),zones:new Set(),species:new Set(),ids:new Set()};
 function extend(s,c){
  if(s.list.length>=maxActions||s.cost+c.cost>budget||s.space+c.space>area||c.zoneId&&s.zones.has(c.zoneId)||c.species&&s.species.has(c.species)||s.list.some(p=>p.actionId==='A10'&&c.actionId==='A10'||p.conflicts.includes(c.id)||c.conflicts.includes(p.id)))return null;
  return {list:[...s.list,c],cost:s.cost+c.cost,space:s.space+c.space,keys:new Set([...s.keys,...c.gaps]),zones:new Set([...s.zones,...(c.zoneId?[c.zoneId]:[])]),species:new Set([...s.species,...(c.species?[c.species]:[])]),ids:new Set([...s.ids,c.id])};
 }
 // Explicit lexicographic policy: distinct non-food resources, months, group-month pairs,
 // then cost, area, action count. No weighted biodiversity score.
 function objective(s){const k=[...s.keys];return [k.filter(x=>RESOURCE_IDS.includes(x)).length,k.filter(x=>x.startsWith('month:')).length,k.filter(x=>x.startsWith('pair:')).length,-s.cost,-s.space,-s.list.length];}
 function better(a,b){const x=objective(a),y=objective(b);for(let i=0;i<x.length;i++){if(x[i]!==y[i])return x[i]>y[i];}return a.list.map(c=>c.id).sort().join('|')<b.list.map(c=>c.id).sort().join('|');}
 let best=initial,greedy=initial,nodes=0,truncated=false;
 while(greedy.list.length<maxActions){let next=greedy;for(const c of candidates){if(greedy.ids.has(c.id))continue;const s=extend(greedy,c);if(s&&better(s,next))next=s;}if(next===greedy)break;greedy=next;}
 best=greedy;
 function search(start,state){if(state.list.length>=maxActions||truncated)return;for(let i=start;i<candidates.length;i++){if(nodes>=maxNodes){truncated=true;return;}nodes++;const s=extend(state,candidates[i]);if(!s)continue;if(better(s,best))best=s;search(i+1,s);if(truncated)return;}}
 search(0,initial);
 const before=base.evidence,after={...before};for(const k of best.keys)after[k]='projected';
 return {available:true,version:'1.0.0',baseline:before,after,selected:best.list.map(({cost,space,...c})=>({...c,costEur:cost/100,areaM2:space/10000})),rejected,eligibleCount:candidates.length,costEur:best.cost/100,areaM2:best.space/10000,remainingBudgetEur:(budget-best.cost)/100,remainingAreaM2:(area-best.space)/10000,filledGaps:[...best.keys].sort(),unknownTargets:unique(best.list.flatMap(c=>c.uncertain)).sort(),evaluated:nodes,exhaustive:!truncated,objectiveOrder:['habitat_resources','flowering_months','group_month_pairs','lower_cost','lower_area','fewer_actions'],legalComplete:false,validated:false,warning:'Projected coverage of supplied candidates only; not demonstrated ecological improvement.'};
}
const api=Object.freeze({assess,plan});if(typeof module==='object'&&module.exports)module.exports=api;else root.KITAHabitatPlanner=api;
})(typeof window!=='undefined'?window:globalThis);
