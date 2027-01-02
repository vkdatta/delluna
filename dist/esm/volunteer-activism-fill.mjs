export const name="volunteer-activism-fill";
export const id="dl_1a86cb494c240a37f53d";
export const url=new URL("../icons/people/groups-community/volunteer-activism/volunteer-activism-fill.svg?v=060a730d32a0dcecb802ee5b2aaacd919347290aba10e58c4c23e58b7bf4eae9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
