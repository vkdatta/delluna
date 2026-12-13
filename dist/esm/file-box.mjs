export const name="file-box";
export const id="dl_a0203b428a6948e39036";
export const url=new URL("../icons/files-storage/files/file-box/file-box.svg?v=59ac74e4d1d2c81b52dec49197457a46767d8123799f638768e671cb2127b492",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
