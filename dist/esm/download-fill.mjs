export const name="download-fill";
export const id="dl_54e1f2c0d35f4e9091fc";
export const url=new URL("../icons/files-storage/transfer-archive/download/download-fill.svg?v=d4284e3384541136ddd9b6f2ce5d6a02a657c0ebb8302b178037d8a51e777a70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
