export const name="file-scan";
export const id="dl_25a004aa170040e3bd8a";
export const url=new URL("../icons/files-storage/files/file-scan/file-scan.svg?v=8461acc418c63b3b74f2c9df034afacb0179d1ac9ccec661652d70d8c7f4ce58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
