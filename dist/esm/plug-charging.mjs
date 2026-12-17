export const name="plug-charging";
export const id="dl_f0f1ace1c6f04080971a";
export const url=new URL("../icons/tools-energy/power-electricity/plug-charging/plug-charging.svg?v=bf643a4533c7e4d16467caa0d7ef01e9b054aee909bf5e7806a236107b173e51",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
