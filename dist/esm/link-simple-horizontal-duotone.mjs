export const name="link-simple-horizontal-duotone";
export const id="dl_679ab837c7004f1bb077";
export const url=new URL("../icons/communication/sharing-links/link-simple-horizontal/link-simple-horizontal-duotone.svg?v=0149d4c84fec91db98b7a60a3e46904c402d4b74423db65c84ac4f1c0d018de1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
