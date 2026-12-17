export const name="garage-light";
export const id="dl_96f9367bc8a14164a600";
export const url=new URL("../icons/smart-home/doors-windows-furniture/garage/garage-light.svg?v=ba7532591c0098715abe99d3f4d255cb13860c35a8dcd25d05f2b88c489cd484",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
