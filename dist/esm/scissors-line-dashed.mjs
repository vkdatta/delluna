export const name="scissors-line-dashed";
export const id="dl_7e8f181dc7d54dac9901";
export const url=new URL("../icons/tools-energy/hand-tools/scissors-line-dashed/scissors-line-dashed.svg?v=f5840e1ca0fc47464e9a4107ea9cba9421680e640ba3396d29b4daa2d253d6c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
