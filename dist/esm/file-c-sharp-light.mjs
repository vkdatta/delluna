export const name="file-c-sharp-light";
export const id="dl_4a0bcc2e6251456f94d8";
export const url=new URL("../icons/files-storage/files/file-c-sharp/file-c-sharp-light.svg?v=930b1111cc23554842ce1ddcb0f8658cc190766a99784a5b066a4e54f20bba71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
