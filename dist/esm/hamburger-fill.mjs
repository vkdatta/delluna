export const name="hamburger-fill";
export const id="dl_80b921ccd73949ecbb05";
export const url=new URL("../icons/food-drink/food/hamburger/hamburger-fill.svg?v=6efe100ca03247f00fa1fd0fdb0a1270c5af40b3ad3d51969c67455c3f2b37dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
