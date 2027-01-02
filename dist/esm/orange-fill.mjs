export const name="orange-fill";
export const id="dl_505d2ad458ac4c8bb5a8";
export const url=new URL("../icons/food-drink/food/orange/orange-fill.svg?v=9e755e3f02a94cf917f7e5f668b21e7f9f9ca1d85f4a42ad2f40454ded912c9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
