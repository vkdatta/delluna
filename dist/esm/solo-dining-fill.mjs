export const name="solo-dining-fill";
export const id="dl_8f005300ba2023471642";
export const url=new URL("../icons/food-drink/food/solo-dining/solo-dining-fill.svg?v=fe260e34550dc9ab761892f125c48d9e80a18d7f42bb885a02366eb1c60ed328",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
