export const name="view-day";
export const id="dl_4d2c17e83a5aa71202a4";
export const url=new URL("../icons/ui/layout-panels/view-day/view-day.svg?v=17b0d34f29092bdf660a77506e9b3877222e06c82340e3888ae7957f0d1bbeb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
