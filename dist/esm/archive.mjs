export const name="archive";
export const id="dl_995faa08342f44fa8765";
export const url=new URL("../icons/files-storage/transfer-archive/archive/archive.svg?v=bde81c0c44e80a7b8bf97f29ec11488c1b48998f2f74b2eb29e13ef8c1975e75",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
