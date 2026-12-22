export const name="handbag-simple";
export const id="dl_e5d92db3ca964f91b521";
export const url=new URL("../icons/finance-commerce/shopping-retail/handbag-simple/handbag-simple.svg?v=94b8f3d098a3118688d367fa0bfa3688d6550248bcdba1f448931996155cb7df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
