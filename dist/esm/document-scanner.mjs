export const name="document-scanner";
export const id="dl_8319cf5e2ada8b77b132";
export const url=new URL("../icons/files-storage/documents-notes/document-scanner/document-scanner.svg?v=2e8fe40744017a80650e78b80cc2eb458bb61e26161e5f9932bc5bdfd275885e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
