export const name="license";
export const id="dl_1d8997e65b9f7b5dfb5b";
export const url=new URL("../icons/security/shields-protection/license/license.svg?v=bbf26005f35d9048bc3a92a9e1c67d8132e8b5088d3b4f82e98febd2f5301090",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
