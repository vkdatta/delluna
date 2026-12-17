export const name="headlights-bold";
export const id="dl_bfa1f1a520ac4f69ba8d";
export const url=new URL("../icons/transport/cars-road/headlights/headlights-bold.svg?v=88cc1e20114f712c67f98f15ec36ff98bca4c4b3ab9d4e40ef23f44628b58527",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
