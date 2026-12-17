export const name="file-question-mark";
export const id="dl_e02e9b9c99034eb2ab9f";
export const url=new URL("../icons/files-storage/files/file-question-mark/file-question-mark.svg?v=375c6b6fa68be67c4a291ee9d02f2c153c9e168eb49f5d1e926aaa350afa712b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
