export const name="umbrella-off";
export const id="dl_ee7352d287214f58a1d1";
export const url=new URL("../icons/nature/weather/umbrella-off/umbrella-off.svg?v=801d1e178f3be39493a83bc85dcaf5f313711078f2bdb9acb86f50593125388d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
