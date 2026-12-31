export const name="steering-wheel-fill";
export const id="dl_41a4e3a71510fd5ccd74";
export const url=new URL("../icons/transport/cars-road/steering-wheel/steering-wheel-fill.svg?v=2971651312dac31e1c738020200c044790a8e5e70fa7d5e61956756f298c1ffc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
