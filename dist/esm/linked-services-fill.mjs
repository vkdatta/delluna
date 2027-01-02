export const name="linked-services-fill";
export const id="dl_3aae617b24671f06746b";
export const url=new URL("../icons/communication/sharing-links/linked-services/linked-services-fill.svg?v=bbabff0876b60318f9e0cf9496016c017ce2afdc5f8a9d40c3b23c78cad63342",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
