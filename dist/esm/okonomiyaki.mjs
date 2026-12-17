export const name="okonomiyaki";
export const id="dl_6acd1edc0e6e9edc80ad";
export const url=new URL("../icons/food-drink/food/okonomiyaki/okonomiyaki.svg?v=f2fa17591896706db849799c9b8d7795d419a69e5d6edb986da16196cdeeb8c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
