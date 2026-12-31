export const name="file-xls-bold";
export const id="dl_f79d9e5190be4f049da3";
export const url=new URL("../icons/files-storage/files/file-xls/file-xls-bold.svg?v=f7f262c9c0c542bb993012bc80cf21c39c19a6937db581bbcf51913badfbbd7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
