export const name="hard-drive-upload";
export const id="dl_0b5a2ab91426412990e9";
export const url=new URL("../icons/files-storage/databases-drives/hard-drive-upload/hard-drive-upload.svg?v=d446d364c856c6f12ef4a51025c59dab786887810f8f2c45e17731ecdc1e5185",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
