export const name="folder-zip";
export const id="dl_3889e85c333457cc1737";
export const url=new URL("../icons/files-storage/folders/folder-zip/folder-zip.svg?v=3ad7f12c178153d5f3bb264fe1b5eb529417e7a5dec5ab28fd80c6301a248e8e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
