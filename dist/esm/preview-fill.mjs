export const name="preview-fill";
export const id="dl_ad124d6b60dc63f10afb";
export const url=new URL("../icons/ui/windows-tabs/preview/preview-fill.svg?v=b7bc3a5d908687b7a1b100101d1c9af1310adbc1597afbf3ddc6e6864be61f30",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
