export const name="apk_document";
export const id="dl_77e3ffa211ce6141db82";
export const url=new URL("../icons/files-storage/documents-notes/apk_document/apk_document.svg?v=a510b1783f71c6f852c81fc6a33ee0512b8a8ffabe16f3a6e02d2843d9cac9e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
