export const name="switches-fill";
export const id="dl_930a06da5e9f7732a9b7";
export const url=new URL("../icons/ui/layout-panels/switches/switches-fill.svg?v=637a59b28df548ddffd1a24bc628db0414e5564db6ab4ef26f072a7b7fe3f0cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
