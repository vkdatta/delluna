export const name="scroll-thin";
export const id="dl_604647e2a07ead601d83";
export const url=new URL("../icons/files-storage/documents-notes/scroll/scroll-thin.svg?v=a5dd4f52468d752da350147f70d98acea290cf9d568d670d02bf27a0f2032810",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
