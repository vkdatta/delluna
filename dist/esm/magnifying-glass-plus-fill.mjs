export const name="magnifying-glass-plus-fill";
export const id="dl_8291e20c743e49ff89eb";
export const url=new URL("../icons/ui/search-filter-sort/magnifying-glass-plus/magnifying-glass-plus-fill.svg?v=c6e475df683ecab9b46cbe9e96fbe82b02266e3797c384b3c5949c2a637a1ed5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
