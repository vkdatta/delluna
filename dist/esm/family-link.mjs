export const name="family-link";
export const id="dl_7da6c700048c57916995";
export const url=new URL("../icons/people/groups-community/family-link/family-link.svg?v=5eba92ad29db69f71223cce66c63fa9ab152d0c7728e3f05ae5f43043a0945e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
