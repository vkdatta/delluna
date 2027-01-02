export const name="margin";
export const id="dl_c480f044089c5982ced7";
export const url=new URL("../icons/ui/layout-panels/margin/margin.svg?v=b79c532c04816268712795597e4a7295395ebf881369bdd8f69a2c42dc5e2951",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
