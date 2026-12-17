export const name="skillet";
export const id="dl_a63282b95c4035e7d2da";
export const url=new URL("../icons/food-drink/food/skillet/skillet.svg?v=f229b531ea8192dd1851d462080504acbefa4694c95844c6a493ac3e05b93036",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
