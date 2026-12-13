export const name="list-plus-light";
export const id="dl_58bb793a7e2647b5bdf8";
export const url=new URL("../icons/text-editing/lists/list-plus/list-plus-light.svg?v=6af41639e1872ef35ff79d54b06cbb194fe0655a43d66ed4c7d222241b0e6744",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
