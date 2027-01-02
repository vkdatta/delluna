export const name="cleaning-services";
export const id="dl_ab5f1b7b172caa9958ac";
export const url=new URL("../icons/smart-home/appliances-kitchen/cleaning-services/cleaning-services.svg?v=004233d9cf2ef2c8a90f28ee1d8dfcd64ee20a5b27af58bd8aec6fd10a92f3cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
