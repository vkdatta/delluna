export const name="square-half-bottom-duotone";
export const id="dl_c13611ea958bf0f72bd5";
export const url=new URL("../icons/shapes/basic-shapes/square-half-bottom/square-half-bottom-duotone.svg?v=0d17ad1518eecb5d035b8986db0a3e993a010148d32d7a520557545a041edd89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
