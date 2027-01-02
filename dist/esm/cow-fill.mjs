export const name="cow-fill";
export const id="dl_42bab2fc20c34c4b8cbd";
export const url=new URL("../icons/nature/animals-insects/cow/cow-fill.svg?v=57564c39e939010fdac49db1f486b0f3e24f3ff1489156703c03e4e6c3ef710e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
