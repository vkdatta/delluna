export const name="restore-page-fill";
export const id="dl_85c170d6c101dace7d72";
export const url=new URL("../icons/files-storage/documents-notes/restore-page/restore-page-fill.svg?v=d3c32c6f0c8d2c0baefc0b6e5fd6cf6a19d492451032cdb25d9c061dc0946404",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
