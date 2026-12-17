export const name="knife-light";
export const id="dl_56fbbd22139e4a078724";
export const url=new URL("../icons/food-drink/food/knife/knife-light.svg?v=a88712c47bd31148e0bb7a61111947eec7c314ac480de4d2ac5e6cd3fabeb087",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
