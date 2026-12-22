export const name="feather-fill";
export const id="dl_c3093b64334b44f387cd";
export const url=new URL("../icons/nature/animals-insects/feather/feather-fill.svg?v=a1ad61140dc7a7b1eb7846c4a8e0b381a9545f6f73a5bf05c54b1e9a756bd172",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
