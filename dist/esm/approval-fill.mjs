export const name="approval-fill";
export const id="dl_9c3542d9886b698509d2";
export const url=new URL("../icons/education-work/legal-approval/approval/approval-fill.svg?v=615aa84c8eb001a1ad85c122bfe364f77a75fd70b367731b813f6b4a7cbff032",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
