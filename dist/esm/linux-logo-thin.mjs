export const name="linux-logo-thin";
export const id="dl_7584c7204f0e480b9273";
export const url=new URL("../icons/brands/logos/linux-logo/linux-logo-thin.svg?v=121e63316f3ef93cebbc1156ec4d33e3a2b2f2af91bc5a91660932cc53442552",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
