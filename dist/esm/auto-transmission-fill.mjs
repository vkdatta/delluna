export const name="auto-transmission-fill";
export const id="dl_d80ae67535a594f31d14";
export const url=new URL("../icons/transport/cars-road/auto-transmission/auto-transmission-fill.svg?v=953f903cbc06e88b417ff8b89ced836331e68a245d3883dc8b30c5419829a833",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
