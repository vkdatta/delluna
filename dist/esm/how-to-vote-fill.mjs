export const name="how-to-vote-fill";
export const id="dl_89385d5906732df1c514";
export const url=new URL("../icons/education-work/legal-approval/how-to-vote/how-to-vote-fill.svg?v=5415b95a0f271e4529ef8c57348d8fc5212dc692dad63d17a6c0efdf94081014",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
