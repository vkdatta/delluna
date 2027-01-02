export const name="share-location";
export const id="dl_6f0b86438e0322b8cc0b";
export const url=new URL("../icons/communication/sharing-links/share-location/share-location.svg?v=8db70ab2d6001e1d62c8ed5670d7aa775336700f5f52f966c18bf3c59c107f2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
