export const name="arrow-elbow-left-up-duotone";
export const id="dl_b9f9e9fc11634a8692cb";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-up/arrow-elbow-left-up-duotone.svg?v=3407db1326bf7d0867ee33ff1037a0ef9ce5ec561b9cf3e938610e5c6c64d3ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
