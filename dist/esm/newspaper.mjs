export const name="newspaper";
export const id="dl_515b4f3d4eed4a62b73a";
export const url=new URL("../icons/files-storage/documents-notes/newspaper/newspaper.svg?v=047e179e41b70213bca54c4b20fceb1469c849ed6a9ac9ed40ffc32671aff13a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
