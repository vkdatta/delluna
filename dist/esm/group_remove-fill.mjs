export const name="group_remove-fill";
export const id="dl_620ecf67b1cc644f568c";
export const url=new URL("../icons/people/groups-community/group_remove/group_remove-fill.svg?v=d5a58585a98438b7d145069cf5627f2e38ce8acc83b667833f78952225d9e8b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
