export const name="cloud_upload-fill";
export const id="dl_69825204edb850941306";
export const url=new URL("../icons/files-storage/cloud/cloud_upload/cloud_upload-fill.svg?v=0ec0cd3c74ddf092510a8587cd93f02712edcea5ad923c54acc414bfd4dafc92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
