export const name="circle-dashed";
export const id="dl_d1cca5234d57451aae57";
export const url=new URL("../icons/shapes/basic-shapes/circle-dashed/circle-dashed.svg?v=87020d35f74ddee28b20f85757f1f7cc0a9698cfe42ee7b82a55fea8998d1427",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
