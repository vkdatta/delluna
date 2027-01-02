export const name="resume-fill";
export const id="dl_43acd4e627628be04373";
export const url=new URL("../icons/files-storage/documents-notes/resume/resume-fill.svg?v=fc402af2ca02e9ef35ea473f07ad4ad6aac60e43d7be93aadeb83219be4d1e0f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
