export const name="file-up";
export const id="dl_61838c4325054e4a88bc";
export const url=new URL("../icons/files-storage/files/file-up/file-up.svg?v=a3c9fb5f62e80fcc8135cf4551874ae90faa15061736647c80a9f2904a85c39a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
