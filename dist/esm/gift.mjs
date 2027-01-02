export const name="gift";
export const id="dl_c308e3a8301a4b9b8b77";
export const url=new URL("../icons/finance-commerce/shopping-retail/gift/gift.svg?v=71d6a3bc1bdd0f5713b7fdf105b20ea132f0a53fbab769c071b460168bcf2200",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
