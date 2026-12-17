export const name="trolley-suitcase-light";
export const id="dl_ac6bcbb07208aca9b2a1";
export const url=new URL("../icons/finance-commerce/shopping-retail/trolley-suitcase/trolley-suitcase-light.svg?v=0f15e58fb829761009b03a971ca42693528c323cd37f9ec7c5cec07ec61d85db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
