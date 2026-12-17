export const name="chair-bold";
export const id="dl_cf1d060d45c04cf0805b";
export const url=new URL("../icons/smart-home/doors-windows-furniture/chair/chair-bold.svg?v=426e3e7b8e700adf189fdb44926a32c0c0cd2230d41348ea541b71939bbb0e3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
