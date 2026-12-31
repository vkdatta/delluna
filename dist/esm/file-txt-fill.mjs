export const name="file-txt-fill";
export const id="dl_d31a41b3f5144688bace";
export const url=new URL("../icons/files-storage/files/file-txt/file-txt-fill.svg?v=65d99c08fbce67c646ddf0cd78ab863febd7fea1d40e8c2542e8efffeb26eb16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
