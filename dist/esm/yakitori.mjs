export const name="yakitori";
export const id="dl_5426de38ffb62d5991c3";
export const url=new URL("../icons/food-drink/food/yakitori/yakitori.svg?v=db4fffd756424276ed0481ae30fba3d8abe7c6b42e4c355324f3f43bc64c4194",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
