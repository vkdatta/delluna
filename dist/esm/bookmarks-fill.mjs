export const name="bookmarks-fill";
export const id="dl_00c0abd2d77b4a21b2f5";
export const url=new URL("../icons/symbols/ratings-favorites/bookmarks/bookmarks-fill.svg?v=9917d4183d5880d2f2a0dd4bc3a6e77bdf527876c7596fd783b31bb39f36491b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
