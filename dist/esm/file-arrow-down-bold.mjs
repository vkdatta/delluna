export const name="file-arrow-down-bold";
export const id="dl_b4858aa89c834ce99e3a";
export const url=new URL("../icons/files-storage/files/file-arrow-down/file-arrow-down-bold.svg?v=8db117454adb3f47d1ecb4e67617a8a1f2a524d560a8cf337bfa68ecb87aad04",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
