export const name="mintmark-fill";
export const id="dl_f8d578a5ca34ac6f0b7c";
export const url=new URL("../icons/symbols/ratings-favorites/mintmark/mintmark-fill.svg?v=a7c79016271f5f22f13404609484ea05b542f1335f1da6a293f36b79ed2ee3ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
