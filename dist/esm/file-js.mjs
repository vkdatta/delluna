export const name="file-js";
export const id="dl_a309dffd349f4335912a";
export const url=new URL("../icons/files-storage/files/file-js/file-js.svg?v=9e98f43a0f8cc1280eff0578ae8d507d1a54d18325fe6efa00c53d679da7d5f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
