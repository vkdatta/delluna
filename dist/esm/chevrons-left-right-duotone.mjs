export const name="chevrons-left-right-duotone";
export const id="dl_dc1d02ad29834ec7bcab";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right/chevrons-left-right-duotone.svg?v=73fa6b7dfa9d1430f892b95e4e3e932ffc7cd8d3a2b52b53d9c5cf42b36f8440",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
