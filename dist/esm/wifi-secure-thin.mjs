export const name="wifi-secure-thin";
export const id="dl_a2043e4cfa16402b8f13";
export const url=new URL("../icons/wifi-icons/wifi-secure/wifi-secure-thin.svg?v=b53269ba8a5806c5c6234237fe7777360c50cf7a420ce1a60f646268a6fc217f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
