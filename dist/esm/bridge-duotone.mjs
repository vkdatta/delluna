export const name="bridge-duotone";
export const id="dl_7be1493979064962a124";
export const url=new URL("../icons/maps-places/buildings/bridge/bridge-duotone.svg?v=b945902a5f0db7a77de7d08109a060ae81111fe9f9ef87687327d04316484c7c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
