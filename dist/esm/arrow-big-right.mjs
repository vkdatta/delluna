export const name="arrow-big-right";
export const id="dl_e0679ac153864315928c";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-right/arrow-big-right.svg?v=e597a676c864bd66bb7a2e5fd064b169c8b71f582e2c197369040abd14cfc030",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
