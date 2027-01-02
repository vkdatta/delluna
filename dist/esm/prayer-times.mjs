export const name="prayer-times";
export const id="dl_644a66faace892b9f1f5";
export const url=new URL("../icons/math/operators/prayer-times/prayer-times.svg?v=b6dff0cbf1d26fd399d43628945156651a52fd8cd00d2550a4eb3eb7a25d072c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
