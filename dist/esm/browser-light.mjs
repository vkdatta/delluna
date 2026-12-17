export const name="browser-light";
export const id="dl_32cacd7d08464e80a949";
export const url=new URL("../icons/ui/windows-tabs/browser/browser-light.svg?v=5576fdfc6680ee3d2630d3a1e17208345d22057cb222cc7f87360c0225a4b51f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
