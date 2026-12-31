export const name="laptop-fill";
export const id="dl_9be45dd1e46f4fb782f6";
export const url=new URL("../icons/devices/computers/laptop/laptop-fill.svg?v=b082524e476f16f0c50747d8d90b0b030e55b04cabef466f45b2aefde621e155",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
