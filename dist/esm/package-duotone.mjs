export const name="package-duotone";
export const id="dl_963eb808a6f744c795f1";
export const url=new URL("../icons/finance-commerce/shopping-retail/package/package-duotone.svg?v=9665a11c41ebab91ba1e36a7a8934dbc9ea30b45d3e4f011c8f63c5ca8e5352b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
