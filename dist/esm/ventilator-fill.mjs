export const name="ventilator-fill";
export const id="dl_7de89d4a9ca8653533fa";
export const url=new URL("../icons/health-medical/medical-care/ventilator/ventilator-fill.svg?v=d0da4a52953bc4603e5138ee8dfbbce708e58335d4f281ef84c042d7887a1048",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
