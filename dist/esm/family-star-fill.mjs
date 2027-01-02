export const name="family-star-fill";
export const id="dl_deed4d83d181a0db2e78";
export const url=new URL("../icons/people/groups-community/family-star/family-star-fill.svg?v=7a932b03eb98ea357bd553a81fe2ac6d3be41ce2898802e80a89d6813a1f52a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
