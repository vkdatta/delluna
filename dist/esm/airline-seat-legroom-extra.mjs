export const name="airline-seat-legroom-extra";
export const id="dl_ddd62df6d0ad4af2b3e7";
export const url=new URL("../icons/icons/airline-seat-legroom-extra/airline-seat-legroom-extra.svg?v=38729878db26464620c5309ab9195e4273738380188379361580ecf8f355320e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
