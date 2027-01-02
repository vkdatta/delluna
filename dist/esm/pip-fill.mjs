export const name="pip-fill";
export const id="dl_a74c36d79350952e7689";
export const url=new URL("../icons/ui/windows-tabs/pip/pip-fill.svg?v=806f21d147767607464d646996bd108e51a22e0f42baad41ae820dd800c90ca7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
