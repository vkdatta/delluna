export const name="file-key";
export const id="dl_950f3fe7c3794423891d";
export const url=new URL("../icons/files-storage/files/file-key/file-key.svg?v=df10d1f7722f36b41377d50c4a263420e21873d3b49eb215e3325521f6f3c7d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
