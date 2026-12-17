export const name="bookmarks-simple-fill";
export const id="dl_cba0b0b5781e4ab49eb7";
export const url=new URL("../icons/symbols/ratings-favorites/bookmarks-simple/bookmarks-simple-fill.svg?v=f3d5ef4740ba5e848ec08a832406d8369afa8a05120051b6d2438e18356be439",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
