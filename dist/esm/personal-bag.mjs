export const name="personal-bag";
export const id="dl_bf0eb298a220cc314cda";
export const url=new URL("../icons/finance-commerce/shopping-retail/personal-bag/personal-bag.svg?v=1e1d120c538e7b143f2aace8dcee01f39aeb0310945988c78288efce7e2d34f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
