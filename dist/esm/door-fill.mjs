export const name="door-fill";
export const id="dl_0d1a5d6a0a164693823e";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door/door-fill.svg?v=f60b6383ec92ec6a494afe665bf16bf7119d045e03d79691cf7cb321df725142",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
