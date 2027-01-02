export const name="roofing";
export const id="dl_306c0a0a2c1ff02b7e90";
export const url=new URL("../icons/tools-energy/hand-tools/roofing/roofing.svg?v=8c96ab1c60821de991579220473c87ba6f5d268ee382e1370b01309d35ed9289",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
