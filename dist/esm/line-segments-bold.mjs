export const name="line-segments-bold";
export const id="dl_f1fea65a9b2f4d34b48a";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-segments/line-segments-bold.svg?v=023d7ad2d5abea1ecd861c732c94f57d50f0d660bbd8a3e61722a65aee1efd02",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
