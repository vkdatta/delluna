export const name="wave-sine-fill";
export const id="dl_497e5eb622c3ab28cf76";
export const url=new URL("../icons/shapes/lines-dots-patterns/wave-sine/wave-sine-fill.svg?v=19e4c0fc65a5e4a718b59142cd84dac992df6b2feedb4ca1fb481e200c045723",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
