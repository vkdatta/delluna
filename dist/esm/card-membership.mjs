export const name="card-membership";
export const id="dl_c4e9b924143fdc25872a";
export const url=new URL("../icons/finance-commerce/payments-cards/card-membership/card-membership.svg?v=1d1fd8660698b8d91137038c452d6907b8a4f47b79605fbeddc632c436853423",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
