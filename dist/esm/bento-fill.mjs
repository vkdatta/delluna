export const name="bento-fill";
export const id="dl_ea5a4ee34f2d0cc02aff";
export const url=new URL("../icons/food-drink/food/bento/bento-fill.svg?v=10cf3bee86686031c5cd85ce359593437714575a5b9690f3ab3d7504df79a3dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
