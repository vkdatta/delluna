export const name="file-ts-fill";
export const id="dl_00403688826744e8af0d";
export const url=new URL("../icons/files-storage/files/file-ts/file-ts-fill.svg?v=e4cbdc2f9dced3f2b6796f2f5b0f45475d00f2d9879486a3d035a7a04ba0e5f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
