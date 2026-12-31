export const name="faders-horizontal-light";
export const id="dl_c8492a4c1b634c2191d2";
export const url=new URL("../icons/ui/selection-controls/faders-horizontal/faders-horizontal-light.svg?v=16bed50bb7f10384f5d078fb74cb01ebd5d9fb5a256b758e59eb3454e882bc5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
