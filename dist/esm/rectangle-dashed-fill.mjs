export const name="rectangle-dashed-fill";
export const id="dl_292bb6d9b914476d88fc";
export const url=new URL("../icons/shapes/basic-shapes/rectangle-dashed/rectangle-dashed-fill.svg?v=426b7a147bc57ad1a83423d6e476a9f615782850c7c923dcb226d6488ff678c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
