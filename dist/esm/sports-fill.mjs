export const name="sports-fill";
export const id="dl_1ba92839d48a8a30fe48";
export const url=new URL("../icons/leisure/sports/sports/sports-fill.svg?v=7cd6688dfaba83493a162b58b476bc9732d1bd7356b67790ce078b6eb255a534",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
