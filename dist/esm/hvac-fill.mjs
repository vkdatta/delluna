export const name="hvac-fill";
export const id="dl_ca0ce0579498603f9e43";
export const url=new URL("../icons/smart-home/climate-hvac/hvac/hvac-fill.svg?v=076a182251db2c2871004d210c1d48546f9ee0fb067184ab352a33c394d3ba4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
