export const name="upload-simple-duotone";
export const id="dl_ff3ab73975949f8e0cec";
export const url=new URL("../icons/files-storage/transfer-archive/upload-simple/upload-simple-duotone.svg?v=f95c3c5150c3c15e27828fd1600cc8b00a60c236b7c911da89941da4bfdb336e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
