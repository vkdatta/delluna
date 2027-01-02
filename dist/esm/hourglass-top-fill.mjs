export const name="hourglass-top-fill";
export const id="dl_7db6a84d60151f0fea3f";
export const url=new URL("../icons/time/clocks-timers/hourglass-top/hourglass-top-fill.svg?v=53d54a10a5f635cc471382ba773556e9742010bf2477f067aecb4c205f06ad65",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
