export const name="grape";
export const id="dl_2905e7d009344883b005";
export const url=new URL("../icons/food-drink/food/grape/grape.svg?v=9f9fc810bc0df4d90f1031700110a5ec9f24f18b13d3bf0f4218d3e328139621",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
