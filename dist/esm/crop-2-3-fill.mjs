export const name="crop-2-3-fill";
export const id="dl_1e0a84755fc58c9b45c1";
export const url=new URL("../icons/media/image-editing/crop-2-3/crop-2-3-fill.svg?v=fa97b082a2d5491698506da2ff2589c3568ee6d9f6a1ceb4ddac15c1cef928fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
