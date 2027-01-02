export const name="kebab-dining";
export const id="dl_9ec22c7be17e8866a006";
export const url=new URL("../icons/food-drink/food/kebab-dining/kebab-dining.svg?v=4658d6e50b80ab18526772f18d145a0e6a78dcc0a36623abb04cd3608dd2231c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
