export const name="clipboard-x";
export const id="dl_bb1ba7776fca4d4198a1";
export const url=new URL("../icons/files-storage/documents-notes/clipboard-x/clipboard-x.svg?v=1df772981b8de80b497db89aeedbb4fccc8b47a3613b030bca5117d70531a033",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
