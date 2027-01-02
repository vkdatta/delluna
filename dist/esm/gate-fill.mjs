export const name="gate-fill";
export const id="dl_ac7e70182a61af26f7e8";
export const url=new URL("../icons/smart-home/doors-windows-furniture/gate/gate-fill.svg?v=3fb29443c2c712314e1d3ed11ff66c9dc84613ee5d6ad136704bec093376c355",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
