export const name="cheese-bold";
export const id="dl_86330c3639a3461086a2";
export const url=new URL("../icons/food-drink/food/cheese/cheese-bold.svg?v=5fb0a9d38b82e21d84f96896eb2aa776633d267ba40940b3b1d956ed77606da2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
