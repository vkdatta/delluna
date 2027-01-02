export const name="cookie-fill";
export const id="dl_e9d192fbcee5588ccb39";
export const url=new URL("../icons/food-drink/food/cookie/cookie-fill.svg?v=b6b662ff480ba30028da154735fa3dde0c71f2638ad9115495e17e291a3bd62d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
