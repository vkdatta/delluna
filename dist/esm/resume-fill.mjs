export const name="resume-fill";
export const id="dl_43acd4e627628be04373";
export const url=new URL("../icons/files-storage/documents-notes/resume/resume-fill.svg?v=5f03922758095653783516e171a567a18c55b8dd50e5c2197a3b397b8077f74b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
