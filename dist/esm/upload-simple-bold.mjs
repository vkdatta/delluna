export const name="upload-simple-bold";
export const id="dl_ae32bb40dffc92cd8de3";
export const url=new URL("../icons/files-storage/transfer-archive/upload-simple/upload-simple-bold.svg?v=777d53f2af2560c2284d6bd3767a4c8ff1ab83a1209bd78c2873cd250b57653e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
