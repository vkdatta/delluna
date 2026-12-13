export const name="assignment";
export const id="dl_1fdea2338041e9a2490a";
export const url=new URL("../icons/files-storage/documents-notes/assignment/assignment.svg?v=d9fe7b845b552dbe347e7ef3010b2c6a567b751e6167cc7014c7589f299079a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
