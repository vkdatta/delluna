export const name="newsstand-fill";
export const id="dl_9a464f2af4b3b056d498";
export const url=new URL("../icons/files-storage/documents-notes/newsstand/newsstand-fill.svg?v=3381df8fedb76aba386601e20c8667ca3f0a7584f3c29ab55acbeeaba6eea3a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
