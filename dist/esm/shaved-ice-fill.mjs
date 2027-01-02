export const name="shaved-ice-fill";
export const id="dl_fe998b02f8cca8d02c0f";
export const url=new URL("../icons/food-drink/food/shaved-ice/shaved-ice-fill.svg?v=2d397dd4fd9638a0fc6dc5e7aaa604ea76e796a0ce7679100c14570f356aa26c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
