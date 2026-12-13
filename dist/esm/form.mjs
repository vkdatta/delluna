export const name="form";
export const id="dl_9f36579fad2b482fb263";
export const url=new URL("../icons/files-storage/documents-notes/form/form.svg?v=82c19f8e6afcaf1520575891c68650604d9cc9a39f80ea9d56c29f13999aa48c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
