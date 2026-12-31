export const name="tags";
export const id="dl_a39f01d305f9434c9d19";
export const url=new URL("../icons/finance-commerce/shopping-retail/tags/tags.svg?v=4f573e991e620195ccd2cc211f0315cf3059d69e0d49eb903928ffb832564c37",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
