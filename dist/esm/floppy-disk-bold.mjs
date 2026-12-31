export const name="floppy-disk-bold";
export const id="dl_3459783772d84e2ca811";
export const url=new URL("../icons/files-storage/databases-drives/floppy-disk/floppy-disk-bold.svg?v=e45201c7c8cf3029419034dccce800a1b25033622a1411b381a7dcdb7c4ac967",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
