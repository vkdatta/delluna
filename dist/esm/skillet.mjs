export const name="skillet";
export const id="dl_a63282b95c4035e7d2da";
export const url=new URL("../icons/food-drink/food/skillet/skillet.svg?v=7d07b4f269a0a3c7513f30a359a5f827459f83aa9f773e611d93d558492319e2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
