export const name="wifi-secure";
export const id="dl_19788be2f90e4a2fa4a5";
export const url=new URL("../icons/wifi-icons/wifi-secure/wifi-secure.svg?v=34e7d016e86f9cfd0776a977bff860f407984da82a1c31fe01df4ba0355d63ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
