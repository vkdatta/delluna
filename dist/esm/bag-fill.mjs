export const name="bag-fill";
export const id="dl_8694513b97254a149be8";
export const url=new URL("../icons/finance-commerce/shopping-retail/bag/bag-fill.svg?v=8607f1e971b81f8b1103cbb7091b58ea838a76d4ca05f998d4419d79f71697fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
