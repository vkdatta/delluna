export const name="nest-detect-fill";
export const id="dl_2a18f9544d226dcbf367";
export const url=new URL("../icons/smart-home/nest-devices/nest-detect/nest-detect-fill.svg?v=e515197b816601d56242a1d505dfee2de57774161eccaa100f01144900b10bec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
