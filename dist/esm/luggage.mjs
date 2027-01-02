export const name="luggage";
export const id="dl_f9bdcaf6775e6b40758b";
export const url=new URL("../icons/leisure/travel-hospitality/luggage/luggage.svg?v=e48772c03bdc11d0c55e9e5b1aaa01048880cfb185bba691eab8b5549f274464",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
