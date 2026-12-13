export const name="groups_3";
export const id="dl_4d5eaaf92581ff2f67db";
export const url=new URL("../icons/people/groups-community/groups_3/groups_3.svg?v=21b4809a848ab336abe56bf81d66d759808d95d75a20ed92016f7048bebcdc84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
