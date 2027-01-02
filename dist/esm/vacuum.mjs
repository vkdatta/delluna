export const name="vacuum";
export const id="dl_61e4d76c3db6e781c0ff";
export const url=new URL("../icons/smart-home/appliances-kitchen/vacuum/vacuum.svg?v=ee785fb96511172eadd3eb1f35d80237c9487084b985f010e208c1a18d38413c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
