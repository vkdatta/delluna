export const name="handbag-thin";
export const id="dl_91036a2947d0470fafeb";
export const url=new URL("../icons/finance-commerce/shopping-retail/handbag/handbag-thin.svg?v=6b235f1b70ad010a2c369c4841a128bed5429d1ac0696c1ff5d943ee8d32c1f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
