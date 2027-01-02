export const name="line-end-square-fill";
export const id="dl_bec6e68615e82b9f42e8";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-end-square/line-end-square-fill.svg?v=d3b038b9008ed1dd32f44e07adcb23c55da8f0d22d0496a94e19b4af1661c7b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
