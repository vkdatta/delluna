export const name="bookmarks-light";
export const id="dl_34fd7fe962a14d40b67c";
export const url=new URL("../icons/symbols/ratings-favorites/bookmarks/bookmarks-light.svg?v=53bd3ed01d00b1e294464f9ddf9d2c2df76c657e613d75aae8b1d5ecc82392f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
