export const name="trolley-duotone";
export const id="dl_dfdb3064390ad9ee5bbb";
export const url=new URL("../icons/finance-commerce/shopping-retail/trolley/trolley-duotone.svg?v=4d49d419e190994d86a1885d15d2690c6bebd81373447b3d3e40c91a07a6a3ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
