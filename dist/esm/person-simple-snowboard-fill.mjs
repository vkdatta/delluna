export const name="person-simple-snowboard-fill";
export const id="dl_42970ed39dbf492192d0";
export const url=new URL("../icons/people/users-accounts/person-simple-snowboard/person-simple-snowboard-fill.svg?v=b28f084af050cf72f8836da199543f33560106481253d47f90a242a8e6ddfa0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
