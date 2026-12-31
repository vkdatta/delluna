export const name="cpu-bold";
export const id="dl_6aa218a2f4594856877b";
export const url=new URL("../icons/devices/hardware-components/cpu/cpu-bold.svg?v=f0f650e313b22a0180fd5829c88e551a57e07442e8c9fa41371410f47418ccfa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
