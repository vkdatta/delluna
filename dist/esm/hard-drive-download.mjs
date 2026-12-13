export const name="hard-drive-download";
export const id="dl_5b5806b08c2847968642";
export const url=new URL("../icons/files-storage/databases-drives/hard-drive-download/hard-drive-download.svg?v=bb337e36b7cf79082b6c0cc17092d25823ce4d569c09cc5e8714664f0eb672d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
