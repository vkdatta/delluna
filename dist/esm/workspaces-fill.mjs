export const name="workspaces-fill";
export const id="dl_75349e13898ec4603b94";
export const url=new URL("../icons/education-work/business-office/workspaces/workspaces-fill.svg?v=944ec7fc183391d3cd289cc1fd444995fd95807a74e3370ee454119aa649231e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
