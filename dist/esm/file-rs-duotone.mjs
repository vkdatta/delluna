export const name="file-rs-duotone";
export const id="dl_6f789b7c4e0f46c3a6ee";
export const url=new URL("../icons/files-storage/files/file-rs/file-rs-duotone.svg?v=2dc1cfda9436e08cd69ee1be0ee240ed33b8cd3e9eecafc1828d84aa7254696c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
