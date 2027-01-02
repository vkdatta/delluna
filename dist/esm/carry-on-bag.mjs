export const name="carry-on-bag";
export const id="dl_c04f8d1825c4a110e5f0";
export const url=new URL("../icons/leisure/travel-hospitality/carry-on-bag/carry-on-bag.svg?v=245405990fd11a926f3fc04bd76f37f61d1140cc17f28a35ec09e28dcf4eca46",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
