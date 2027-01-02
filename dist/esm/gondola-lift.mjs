export const name="gondola-lift";
export const id="dl_5f231fd81ff053d6409a";
export const url=new URL("../icons/transport/public-transit/gondola-lift/gondola-lift.svg?v=7b46f63d36134edd234b533e179d0910dba72e30ce41ae0102ecb89f1286ca97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
