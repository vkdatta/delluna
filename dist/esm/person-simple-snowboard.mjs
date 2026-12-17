export const name="person-simple-snowboard";
export const id="dl_8bdcf1f49b1d42f39b4a";
export const url=new URL("../icons/people/users-accounts/person-simple-snowboard/person-simple-snowboard.svg?v=3acfa96ad219f0b3581a611a79bf15c085db46df7b0347d61e4cbdb160faa57e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
