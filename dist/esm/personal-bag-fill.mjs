export const name="personal-bag-fill";
export const id="dl_f1f0c67f5e1bca836af7";
export const url=new URL("../icons/finance-commerce/shopping-retail/personal-bag/personal-bag-fill.svg?v=8a31f9d4a85ff2a2c28b3407d7e82840c710e0cd88b29b60fc6e04e67b1b86c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
