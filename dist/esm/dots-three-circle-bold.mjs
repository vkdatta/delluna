export const name="dots-three-circle-bold";
export const id="dl_0bb1d3a806a042d7a8d7";
export const url=new URL("../icons/ui/menus-navigation/dots-three-circle/dots-three-circle-bold.svg?v=9271b30c4de50c460a5d10db3b1c911f9b7e0bc8a267accb0c9b12858b0bd9be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
