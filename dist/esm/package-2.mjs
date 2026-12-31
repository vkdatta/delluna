export const name="package-2";
export const id="dl_683ca5442e44cdaf00d5";
export const url=new URL("../icons/finance-commerce/shopping-retail/package_2/package-2/package-2.svg?v=bef65a172bf7adb48407ecceb3a48f1355b74d9420849e55b0c23aeb69bd934f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
