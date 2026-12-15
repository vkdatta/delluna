export const name="wifi-search-duotone";
export const id="dl_cc07e4112cd74f79b22d";
export const url=new URL("../icons/wifi-icons/wifi-search/wifi-search-duotone.svg?v=f5fa5fdf5e03c023aae55c2ed7161c43d9c71384ad9d7483bba64dbaaa8963ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
