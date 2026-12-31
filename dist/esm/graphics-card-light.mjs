export const name="graphics-card-light";
export const id="dl_db16b3f17fe545049944";
export const url=new URL("../icons/finance-commerce/payments-cards/graphics-card/graphics-card-light.svg?v=d281500675301492ca8de68de27449a6fc539b141f32f93970550f213576756a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
