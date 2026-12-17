export const name="bookmark-minus";
export const id="dl_5be028686ed84f8b87c0";
export const url=new URL("../icons/symbols/ratings-favorites/bookmark-minus/bookmark-minus.svg?v=bd65bdc224282f6edfbbffe745c3ff24154c63196f69188623c6b079e46c483e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
