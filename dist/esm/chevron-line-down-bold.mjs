export const name="chevron-line-down-bold";
export const id="dl_0085a162f2ea43b3af10";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-down/chevron-line-down-bold.svg?v=d22f09468515bce27b5ef32088b80dcf17ead09b8e3000e1288ecfe6e338be4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
