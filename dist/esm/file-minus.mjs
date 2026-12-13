export const name="file-minus";
export const id="dl_bf57b22802db4e97a043";
export const url=new URL("../icons/files-storage/files/file-minus/file-minus.svg?v=99f44ec763d0773b2ba01e1b6ef282d46afdab020f94fee393066b128bf34c3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
