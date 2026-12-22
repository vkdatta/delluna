export const name="bring-your-own-ip";
export const id="dl_330632ce9e38cafe5421";
export const url=new URL("../icons/development/code/bring-your-own-ip/bring-your-own-ip.svg?v=5557d21c9ab3a490d741d09cd4effe3f9ac54de746b743b774229c1ee46309f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
