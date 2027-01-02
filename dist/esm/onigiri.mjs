export const name="onigiri";
export const id="dl_8601162bfd0c40c18bbe";
export const url=new URL("../icons/food-drink/food/onigiri/onigiri.svg?v=e51127f1d270bb439520dcade19722fa8439172822f00e6848b7d29a021ffa61",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
