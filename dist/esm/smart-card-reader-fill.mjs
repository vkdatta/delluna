export const name="smart-card-reader-fill";
export const id="dl_b9507cca15f6a4cc03f2";
export const url=new URL("../icons/finance-commerce/payments-cards/smart-card-reader/smart-card-reader-fill.svg?v=a320b0121c0a409b80d94f7b6d60f67cafcf4f506735279e91a9fa40169ed0ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
