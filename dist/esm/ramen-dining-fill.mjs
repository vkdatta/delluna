export const name="ramen-dining-fill";
export const id="dl_6541884aa7c82c5202ac";
export const url=new URL("../icons/food-drink/food/ramen-dining/ramen-dining-fill.svg?v=d04d16d00da83f66656311638acb3cb927ad035afbc69603e663d8d722142c30",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
