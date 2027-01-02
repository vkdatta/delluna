export const name="rice-bowl-fill";
export const id="dl_f28564f9ebc99fdf8b2a";
export const url=new URL("../icons/food-drink/food/rice-bowl/rice-bowl-fill.svg?v=1bf1cb811ded1fba780331b7d14bec401647e95eea371de0de5f62cafdc34ff0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
