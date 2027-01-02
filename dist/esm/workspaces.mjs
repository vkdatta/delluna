export const name="workspaces";
export const id="dl_82daf32731dd53df3ae1";
export const url=new URL("../icons/education-work/business-office/workspaces/workspaces.svg?v=91701a1addf447c4ef568882b0c0848e5334030154156cf85f52708b8633d7de",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
