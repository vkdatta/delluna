export const name="banknote-check";
export const id="dl_1b7011f3feae4b838366";
export const url=new URL("../icons/finance-commerce/money-currency/banknote-check/banknote-check.svg?v=4aa9597350be58c9d3d93f0b6e3b858e95452ce6371da39133a1a7b321f7a354",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
