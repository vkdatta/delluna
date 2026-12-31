export const name="arrows-down-up";
export const id="dl_e5d1da6626df494a929a";
export const url=new URL("../icons/arrows/swap-sync/arrows-down-up/arrows-down-up.svg?v=64046920e174a406b080ec61e040bf73bf231be019d92ce8caec14d2035e167d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
