export const name="file-pdf-fill";
export const id="dl_95ab054112f3414f8b00";
export const url=new URL("../icons/files-storage/files/file-pdf/file-pdf-fill.svg?v=12622b293b9a1efa1f56969ca74ab88085d388c4be926f81cfcb49406a8da05d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
