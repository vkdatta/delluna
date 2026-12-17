export const name="hourglass-simple-high-fill";
export const id="dl_a7a24e33d991439c9f04";
export const url=new URL("../icons/time/clocks-timers/hourglass-simple-high/hourglass-simple-high-fill.svg?v=39d3953f95e980d4ad2fd4d8b19ccbb825fd46566f578c2d9505f6145d932618",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
