export const name="japanese-flag-fill";
export const id="dl_f586aeedd2ee1b169d28";
export const url=new URL("../icons/food-drink/food/japanese-flag/japanese-flag-fill.svg?v=95fe0535d3e826b096af0f5f6d91af409e3a486efc242553c6520009637e5dac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
