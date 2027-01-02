export const name="widget-medium";
export const id="dl_7ea1d16a8f19572d8e88";
export const url=new URL("../icons/mobile/apps/widget-medium/widget-medium.svg?v=b75d1fde6b7d2e33fc461957b2b58d81b3c8152340cc7743a3f71aae385755fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
