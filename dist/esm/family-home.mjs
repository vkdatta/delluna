export const name="family-home";
export const id="dl_ccd5c51c9fd1f1326b58";
export const url=new URL("../icons/people/groups-community/family-home/family-home.svg?v=80c45ef4d4e191689241ce8c882515c2b0b83df75e0827b3dfa7c81225a9f69a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
