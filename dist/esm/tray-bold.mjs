export const name="tray-bold";
export const id="dl_ed747f8232ff9649a20d";
export const url=new URL("../icons/files-storage/documents-notes/tray/tray-bold.svg?v=614b4a9cce26501a6a12500dc8f68299cb738061f75b316b910544ebfa5093f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
