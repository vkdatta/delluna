export const name="paint-bucket-duotone";
export const id="dl_b426ec556bbf417c9edc";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-bucket/paint-bucket-duotone.svg?v=d7b4c8c7c5c659878d9c87438e25cd65d39ce61deda1c9f39c8548cbdbcd5da4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
