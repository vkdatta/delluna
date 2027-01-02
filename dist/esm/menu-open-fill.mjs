export const name="menu-open-fill";
export const id="dl_f2384701b597b50898ba";
export const url=new URL("../icons/ui/menus-navigation/menu-open/menu-open-fill.svg?v=bcbd6fd09603058ff72db70027fbed6b20f7386503704e9aedc1757df94bd333",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
