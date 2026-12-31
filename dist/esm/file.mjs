export const name="file";
export const id="dl_cd68687aa5572e33c917";
export const url=new URL("../icons/files-storage/files/file/file.svg?v=c5caceb831e43f59d796dab2c9d9e072054d020e0acf0a237907f4de82f6232f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
