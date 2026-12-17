export const name="file-txt-bold";
export const id="dl_715972e522d64e2a9e75";
export const url=new URL("../icons/files-storage/files/file-txt/file-txt-bold.svg?v=78cd83c18711a3cf044771f26202c4a77b313740e7087636ff2f0453750b8364",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
