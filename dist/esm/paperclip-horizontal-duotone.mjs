export const name="paperclip-horizontal-duotone";
export const id="dl_af95cfc548d34bebb0d3";
export const url=new URL("../icons/communication/sharing-links/paperclip-horizontal/paperclip-horizontal-duotone.svg?v=4ebb764bbe0fa3dbbf5421e4e7e35efda8a1ad32139c5aa68988469b34094ee2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
