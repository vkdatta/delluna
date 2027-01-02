export const name="ballot-fill";
export const id="dl_bb08706bd9d8cc0156a5";
export const url=new URL("../icons/education-work/legal-approval/ballot/ballot-fill.svg?v=f51c6086f9365e1053873865665621338bc7b75fe811f3ec64a2df4f2b87149a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
