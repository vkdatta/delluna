export const name="local-dining-fill";
export const id="dl_4b0f9ece47f6878c87e3";
export const url=new URL("../icons/food-drink/food/local-dining/local-dining-fill.svg?v=e5ae352c6ba124183a7e8605f896720c33ead0178ef6f779e3b7f9b894f0a9d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
