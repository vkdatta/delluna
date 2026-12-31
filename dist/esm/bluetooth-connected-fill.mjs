export const name="bluetooth-connected-fill";
export const id="dl_e43ba33fa64b48b181b0";
export const url=new URL("../icons/mobile/connectivity/bluetooth-connected/bluetooth-connected-fill.svg?v=923220757c5fe89ace020653fe933ae267de59308ebac13699196599291793fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
