export const name="avg-time-fill";
export const id="dl_aad226ec21d914e6a493";
export const url=new URL("../icons/time/clocks-timers/avg-time/avg-time-fill.svg?v=c556d1a70a115c4a2a63799c5f444383697fa054c61eaea5543db37c2f33b961",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
