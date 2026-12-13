export const name="bookmark-check";
export const id="dl_8db5a11b4db4403483f2";
export const url=new URL("../icons/symbols/ratings-favorites/bookmark-check/bookmark-check.svg?v=7412e1b0ec1a2277164c212c1b7ed62169d227ccc095f48091c10f79bf64b53e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
