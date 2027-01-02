export const name="point-scan-fill";
export const id="dl_7b2e1131ba7723103d61";
export const url=new URL("../icons/devices/scanning/point-scan/point-scan-fill.svg?v=e0421bf9b31f9da0f8293ed59d0c1ba9cfcdc8fd556eaae984b86d685bf33849",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
