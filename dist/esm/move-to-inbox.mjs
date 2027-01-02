export const name="move-to-inbox";
export const id="dl_1a1799d55638ec575074";
export const url=new URL("../icons/communication/email/move-to-inbox/move-to-inbox.svg?v=5d0f985293aa8bd8cad3d6878d37e5d5a623e28854343f8da811f31176a042f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
