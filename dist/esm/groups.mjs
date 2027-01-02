export const name="groups";
export const id="dl_8ce0898547d3f9249d05";
export const url=new URL("../icons/people/groups-community/groups/groups.svg?v=0733e4d5ffc771078673800d1e29c49a936664ef3677555f8c8dcd10420f3ef6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
