export const name="partner-heart";
export const id="dl_5092a1685ba1b851d1c1";
export const url=new URL("../icons/symbols/ratings-favorites/partner-heart/partner-heart.svg?v=d520fe57db454ea03496a58b08fbd348553e98963d559f0cca38e0b3c887d756",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
