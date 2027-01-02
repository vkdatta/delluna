export const name="local-bar";
export const id="dl_47abc78410ef49128a13";
export const url=new URL("../icons/food-drink/drinks/local-bar/local-bar.svg?v=f7c9204bc95a1299163da681d5284d0e0efa792a826a9589a5925bf3437a69ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
