export const name="folder";
export const id="dl_18305818779e2027e38c";
export const url=new URL("../icons/bug-folder-icons/folder/folder.svg?v=6bb809b602c3815a1e8f1774e6da7d47d93b0fff5012b90671786fc0c36e2d91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
