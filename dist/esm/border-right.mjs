export const name="border-right";
export const id="dl_b4ca27a9c175303b2027";
export const url=new URL("../icons/text-editing/tables/border-right/border-right.svg?v=3d3a662520431b3ad214a2d9668b76b4f0f65c65e9c3eb2389935228e6f1c69f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
