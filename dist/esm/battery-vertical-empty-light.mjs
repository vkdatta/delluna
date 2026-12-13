export const name="battery-vertical-empty-light";
export const id="dl_b23a8609db1543869382";
export const url=new URL("../icons/mobile/battery/battery-vertical-empty/battery-vertical-empty-light.svg?v=2df61c8723320e65e79d2b3970bd763b29981915072eaf9d5cc31635389020bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
