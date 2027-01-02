export const name="garage-duotone";
export const id="dl_3eb41562cc854e6a9183";
export const url=new URL("../icons/smart-home/doors-windows-furniture/garage/garage-duotone.svg?v=712a44e1a7b1f42cecf75044c40ac250a6fcd4211303e131a832fadd1d974e97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
