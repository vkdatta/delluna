export const name="banknote-arrow-up";
export const id="dl_0b02d99570dd48a39a7e";
export const url=new URL("../icons/finance-commerce/money-currency/banknote-arrow-up/banknote-arrow-up.svg?v=5d2e60f576357484a0503019a570e2c3570c43b3d13fb78bb7510be327afaacb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
