export const name="grading-fill";
export const id="dl_1ef49e225bd6ec1b3b29";
export const url=new URL("../icons/files-storage/documents-notes/grading/grading-fill.svg?v=679707c33424a4357122cc38fb6f68b90f4ff9ed21bfc76503e1751b63d80ffb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
