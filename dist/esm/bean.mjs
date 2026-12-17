export const name="bean";
export const id="dl_b2c39b2de41d476cb28c";
export const url=new URL("../icons/food-drink/food/bean/bean.svg?v=c3c5bf61f059382d698b2db57f2848a073ebcac5b9171129546dcd33f9f6feb8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
