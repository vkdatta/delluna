export const name="volunteer-activism";
export const id="dl_e78f32fca47cf13430af";
export const url=new URL("../icons/people/groups-community/volunteer-activism/volunteer-activism.svg?v=3cbc9d42b5608c6e8783fa6ea9746f693dea439b8e6a4398235d8f7431646bac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
