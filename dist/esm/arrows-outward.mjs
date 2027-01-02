export const name="arrows-outward";
export const id="dl_aa38b683bc38b769c692";
export const url=new URL("../icons/arrows/swap-sync/arrows-outward/arrows-outward.svg?v=9c6c73343735099d49d202ea20e0b5fa308432dd4d74e334e193317ab7b18c27",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
