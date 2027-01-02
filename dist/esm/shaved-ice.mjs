export const name="shaved-ice";
export const id="dl_5d7a89ef6cc7e493cd1a";
export const url=new URL("../icons/food-drink/food/shaved-ice/shaved-ice.svg?v=486d7c73f8bdcffc9c2ad1231cde478e663d293d06720beb01920a3e9d0c32ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
