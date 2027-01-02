export const name="avocado-fill";
export const id="dl_a8c5f3f8be9a4e81bd83";
export const url=new URL("../icons/food-drink/food/avocado/avocado-fill.svg?v=1ac4688f35f53d6b41a8f4eac843d2283c57f2697f4918cf760ef66adbecabde",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
