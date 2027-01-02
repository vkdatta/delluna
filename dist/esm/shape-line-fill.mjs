export const name="shape-line-fill";
export const id="dl_b81352cc3759fffbe9ae";
export const url=new URL("../icons/shapes/lines-dots-patterns/shape-line/shape-line-fill.svg?v=a57746029dbb4fbd9271928072ddab58611f87643f5d94dda5fdfd60df25b193",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
