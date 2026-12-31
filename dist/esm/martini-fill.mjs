export const name="martini-fill";
export const id="dl_4f89b83ae8724f79b7a7";
export const url=new URL("../icons/food-drink/drinks/martini/martini-fill.svg?v=7ee881f34bef3bf8c6cdebd5863e00c967195d835b139786708c6eb9ffcd0383",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
