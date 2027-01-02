export const name="move-to-inbox-fill";
export const id="dl_e773b3837cae2fef04b6";
export const url=new URL("../icons/communication/email/move-to-inbox/move-to-inbox-fill.svg?v=d9d0f81e300533d2d9ba2dd23e4f6da8851356a6de4e232041c8900980174f57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
