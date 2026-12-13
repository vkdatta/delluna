export const name="volunteer_activism-fill";
export const id="dl_1a86cb494c240a37f53d";
export const url=new URL("../icons/people/groups-community/volunteer_activism/volunteer_activism-fill.svg?v=3f418152538d117c69890555da16f66fca063140b58633e2952d8dc22552614b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
