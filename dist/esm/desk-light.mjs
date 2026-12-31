export const name="desk-light";
export const id="dl_b8dc47a58fd143009196";
export const url=new URL("../icons/smart-home/doors-windows-furniture/desk/desk-light.svg?v=ea99dcc8ced6e81bf085395c76a10dda4e23f3697627e76447117526474d8c54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
