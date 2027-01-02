export const name="energy-program-saving-fill";
export const id="dl_fe4e668906e7839b1595";
export const url=new URL("../icons/tools-energy/power-electricity/energy-program-saving/energy-program-saving-fill.svg?v=98ac516065345c67dc34282a3de3ddf6abc4e5bb1e87b6eedb95b7a8ee96eadc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
