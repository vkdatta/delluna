export const name="shopping-bag-speed";
export const id="dl_41cc39c8a244c1c6d061";
export const url=new URL("../icons/finance-commerce/shopping-retail/shopping-bag-speed/shopping-bag-speed.svg?v=8fe01343c3c24d2eaa3ba021f4948afd77cada926a06ffc1ebc8cb1f7e258dc0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
