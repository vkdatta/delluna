export const name="carry-on-bag-fill";
export const id="dl_7d9ea330a0af1cde693e";
export const url=new URL("../icons/leisure/travel-hospitality/carry-on-bag/carry-on-bag-fill.svg?v=8fdcef9f9dced35966b50b9622d208ffed51d79c66f1b860bd7114ccc35181fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
