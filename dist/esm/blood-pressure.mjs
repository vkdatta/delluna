export const name="blood-pressure";
export const id="dl_2a0ff0d0c7cadbc302ea";
export const url=new URL("../icons/health-medical/medical-care/blood-pressure/blood-pressure.svg?v=a593e77adf05a4af05b6e9a2bbf0f9627def9705270de76720b6bd177e98ebb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
