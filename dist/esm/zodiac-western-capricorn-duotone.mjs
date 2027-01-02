export const name="zodiac-western-capricorn-duotone";
export const id="dl_b8e0c9f78fb54cf09c6a";
export const url=new URL("../icons/icons/zodiac-western-capricorn/zodiac-western-capricorn-duotone.svg?v=4a8dc0fe01937f8173fb5253987a5123e01b157ddb9ba04488412e139621a794",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
