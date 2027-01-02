export const name="label-fill";
export const id="dl_6acf061b2411f89d1c0c";
export const url=new URL("../icons/finance-commerce/shopping-retail/label/label-fill.svg?v=e3ff2714cbca7498084b6690f0fda2569d9b291daa9e2f4d9a114453eb2556cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
