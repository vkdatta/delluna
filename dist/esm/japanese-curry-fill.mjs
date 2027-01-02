export const name="japanese-curry-fill";
export const id="dl_1e4afda770371620230d";
export const url=new URL("../icons/food-drink/food/japanese-curry/japanese-curry-fill.svg?v=af3f61efd3fa745a458724f3ae6b6104ab37ee2ccd2a2c34e3ad047d8722c622",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
