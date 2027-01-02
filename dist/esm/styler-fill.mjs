export const name="styler-fill";
export const id="dl_fc93600ecd4f40111c9a";
export const url=new URL("../icons/drawing-design/color-effects/styler/styler-fill.svg?v=5b0a4eb80e14253a71ad7b540760134919da48c473167e28697fa43782fc9515",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
