export const name="low-priority-fill";
export const id="dl_440b762a42d615af01e6";
export const url=new URL("../icons/ui/status-alerts/low-priority/low-priority-fill.svg?v=fb17dc9c302bf966d28f538015a7ab50cfb6026746f4996ea9193aa6bf5a14e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
