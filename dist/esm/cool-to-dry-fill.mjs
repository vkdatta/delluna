export const name="cool-to-dry-fill";
export const id="dl_6d445232ab9b68ecc250";
export const url=new URL("../icons/smart-home/climate-hvac/cool-to-dry/cool-to-dry-fill.svg?v=6d84324927f0c1a990a1d700678f10fc04272d89cf6ba4ed40eee6ae6643a728",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
