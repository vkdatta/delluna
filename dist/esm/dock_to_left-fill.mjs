export const name="dock_to_left-fill";
export const id="dl_2329d1503eeb0db8ea39";
export const url=new URL("../icons/devices/peripherals/dock_to_left/dock_to_left-fill.svg?v=0655254b22cddd74064fd79da34975d9745fc3fc3afb1e2489871859ae188687",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
