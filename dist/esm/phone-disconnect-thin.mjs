export const name="phone-disconnect-thin";
export const id="dl_1f59349cf9f5402480a5";
export const url=new URL("../icons/communication/calls-contacts/phone-disconnect/phone-disconnect-thin.svg?v=0c4d15c6a21a0dcddcd80660e5f289eafb7dd0e6aeae65b19cb3ba4d87720ee1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
