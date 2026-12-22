export const name="ambulance-bold";
export const id="dl_7bb8ad2abeb242f9ad01";
export const url=new URL("../icons/health-medical/medical-care/ambulance/ambulance-bold.svg?v=c9e46c5b4dc16eae88655c8024c09038176b105929790b42389b8529cf6116f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
