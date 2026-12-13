export const name="drive_folder_upload";
export const id="dl_ba7a97dcbd04c9c4be36";
export const url=new URL("../icons/files-storage/files/drive_folder_upload/drive_folder_upload.svg?v=f212bde0ba3a1b221929f78b6598476aa078b7f6599e8406bde538b36f7e56b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
