export const name="head-circuit-bold";
export const id="dl_95c468c7fa0048399434";
export const url=new URL("../icons/devices/hardware-components/head-circuit/head-circuit-bold.svg?v=0609418ef08726307e44058e922325d414f01bcafb3e2fe457db5fd2eda35173",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
