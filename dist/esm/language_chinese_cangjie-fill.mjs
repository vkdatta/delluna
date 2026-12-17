export const name="language_chinese_cangjie-fill";
export const id="dl_5c43afe63c22d22c53c5";
export const url=new URL("../icons/maps-places/globes-world/language_chinese_cangjie/language_chinese_cangjie-fill.svg?v=63465a3664df799f58e134a73262c86d45b296e6be599dc9630a50ed6f2c03f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
