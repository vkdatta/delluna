export const name="number-square-zero-fill";
export const id="dl_ef07fa353c7e471bacc6";
export const url=new URL("../icons/math/numbers/number-square-zero/number-square-zero-fill.svg?v=caec8d728507838833a3ba9027401f30235e4568f2316fbecffa25365e8fa4e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
