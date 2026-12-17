export const name="list-plus-fill";
export const id="dl_83e0936255694ab9b1bd";
export const url=new URL("../icons/text-editing/lists/list-plus/list-plus-fill.svg?v=e31fcb1aac68757fec6553963b0df560d5ba5a64664411f3f287969f296317ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
