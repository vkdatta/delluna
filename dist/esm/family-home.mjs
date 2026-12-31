export const name="family-home";
export const id="dl_ccd5c51c9fd1f1326b58";
export const url=new URL("../icons/people/groups-community/family-home/family-home.svg?v=31e1c274ff2d9b6e2f48f2664498aa7d8a3914489bfc73be1ef71520aff23879",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
