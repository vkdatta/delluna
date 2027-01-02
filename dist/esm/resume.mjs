export const name="resume";
export const id="dl_0c34d9394b0884ee3489";
export const url=new URL("../icons/files-storage/documents-notes/resume/resume.svg?v=9fa37a11b0965657c437d694b545f20ec983ad345e5dc90429534a04eec6a873",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
