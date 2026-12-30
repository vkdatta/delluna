export const name="chevrons-left";
export const id="dl_bb40b34ea33544219b02";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left/chevrons-left.svg?v=95ad2ca582b9984ae3584946bceb5da14c61c50cd8169c64a0e1a317733c0b79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
