export const name="air-purifier";
export const id="dl_0c52b012508d95bf8727";
export const url=new URL("../icons/smart-home/climate-hvac/air-purifier/air-purifier.svg?v=fd56542af7341869751fc5902c1d64dd980dbb7cb96a5d5991d779d9cc4197fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
