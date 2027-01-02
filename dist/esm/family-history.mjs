export const name="family-history";
export const id="dl_82e34fd9ea39f378ac9e";
export const url=new URL("../icons/people/groups-community/family-history/family-history.svg?v=adf91e1e85fcd84af52cfa08e49366bc4e518d15713ff6189de2e2f98471fbc0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
