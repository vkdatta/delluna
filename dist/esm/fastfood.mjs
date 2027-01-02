export const name="fastfood";
export const id="dl_c53d8d9be0f44f311c3f";
export const url=new URL("../icons/food-drink/food/fastfood/fastfood.svg?v=a6a476ed72a47fd1ec9030c3494d30c669e9394ab8885c9e1cbae4cc108257ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
