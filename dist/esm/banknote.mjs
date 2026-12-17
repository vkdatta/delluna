export const name="banknote";
export const id="dl_fa9d47e8210f48cb9ec4";
export const url=new URL("../icons/finance-commerce/money-currency/banknote/banknote.svg?v=c70cd9c3f62f8e992c3d23e7474d38c43bc51361c6c56d297a57abc915ea8c9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
