export const name="file-py-bold";
export const id="dl_c7a5c9b125524330834c";
export const url=new URL("../icons/files-storage/files/file-py/file-py-bold.svg?v=e5729fa6bdbfbc2485e26951e8b0bdf94b2352f692209cefb48381109b722ed7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
