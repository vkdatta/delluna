export const name="personal-bag-fill";
export const id="dl_f1f0c67f5e1bca836af7";
export const url=new URL("../icons/finance-commerce/shopping-retail/personal-bag/personal-bag-fill.svg?v=7e25a75e80f9d45678b834d2e6fd2178efbecfd94a9ea42682acb2e833308433",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
