export const name="cloud-download";
export const id="dl_ed8bf05966d2439d9b54";
export const url=new URL("../icons/files-storage/cloud/cloud-download/cloud-download.svg?v=3ff03953d940ced5d120f2869fb5d416d62644046190cbcc29d4ebf8429b1eeb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
