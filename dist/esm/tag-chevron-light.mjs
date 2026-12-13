export const name="tag-chevron-light";
export const id="dl_4811d1e24c6d4e50fca7";
export const url=new URL("../icons/finance-commerce/shopping-retail/tag-chevron/tag-chevron-light.svg?v=275b40413f6fe060d21f769a0b0fcf00306523a3d9ae00e6b9fab5e21b490ab5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
