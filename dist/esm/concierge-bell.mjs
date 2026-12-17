export const name="concierge-bell";
export const id="dl_3bf4ba50e86d4e6b839f";
export const url=new URL("../icons/leisure/travel-hospitality/concierge-bell/concierge-bell.svg?v=559f6923b353a5b3fc6964c7a9a8452f86e40a1b99533f912c8dcde7aa85a2d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
