export const name="arrow-insert-fill";
export const id="dl_d2d9b7d6c21dc4102bef";
export const url=new URL("../icons/arrows/straight/arrow-insert/arrow-insert-fill.svg?v=1dac1bd2cb3d44289f40ba6c6fb449c79dbb58ccfa56a320f8511b3980d4213c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
