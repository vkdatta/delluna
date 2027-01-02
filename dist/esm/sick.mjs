export const name="sick";
export const id="dl_4aae7ecea5c42fe7fb35";
export const url=new URL("../icons/health-medical/medical-care/sick/sick.svg?v=7bb35e2025c581be31bc8aed2b40c632a917fbf635cba81090e4913b602b0c05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
