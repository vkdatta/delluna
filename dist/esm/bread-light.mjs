export const name="bread-light";
export const id="dl_20e30b0510014a96ba80";
export const url=new URL("../icons/food-drink/food/bread/bread-light.svg?v=9af5a3f44aaa56199924f2c45366ed0174c4eebf5b2282897ca66b6a6a8f52a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
