export const name="broccoli";
export const id="dl_22bbf55496c4491d8be8";
export const url=new URL("../icons/food-drink/food/broccoli/broccoli.svg?v=267ece9036bf21395df5d2eeb5dd4e0721a4d9f9bfc9057fcf052db0103c560c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
