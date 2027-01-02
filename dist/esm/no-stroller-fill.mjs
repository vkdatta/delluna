export const name="no-stroller-fill";
export const id="dl_3d62ab310dbcf8d6c652";
export const url=new URL("../icons/transport/cars-road/no-stroller/no-stroller-fill.svg?v=3115de12ac7def3cb3a7bd88ebd757e81399162d08703bd9bda0f016f9948f76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
