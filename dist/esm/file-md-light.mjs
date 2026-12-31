export const name="file-md-light";
export const id="dl_d432269ed9bd4c2eafc4";
export const url=new URL("../icons/files-storage/files/file-md/file-md-light.svg?v=b89b81246cf051b15695326f6c180a3f69f7d0d8eaf6e755d2f99c7224bde67f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
