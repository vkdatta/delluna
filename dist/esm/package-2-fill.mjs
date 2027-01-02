export const name="package-2-fill";
export const id="dl_10ab62212c706bcff878";
export const url=new URL("../icons/finance-commerce/shopping-retail/package_2/package-2/package-2-fill.svg?v=160f413b778e945ff85d6cc005e20126442369f3a049b67d520faf009792c86b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
