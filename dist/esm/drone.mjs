export const name="drone";
export const id="dl_22aab0710c054fc3adc7";
export const url=new URL("../icons/transport/air-sea/drone/drone.svg?v=b747a2bd32a3b9d778f3003262f61a8a6c981ac02e4f3cb73aded882cbf6b057",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
