export const name="file-c";
export const id="dl_5c7efbe0c5b04907955e";
export const url=new URL("../icons/files-storage/files/file-c/file-c.svg?v=cba4a03e0d1834d709c0c5383b449049aab537c37c9baa6ebfd627179816ab28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
