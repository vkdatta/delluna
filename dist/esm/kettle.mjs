export const name="kettle";
export const id="dl_5ad9dcffa7c9faa563d0";
export const url=new URL("../icons/smart-home/appliances-kitchen/kettle/kettle.svg?v=f89415eb9026355638363e80bc68c83074a5c8dcff7843e44115fc4a791e29ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
