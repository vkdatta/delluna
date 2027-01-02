export const name="king-bed";
export const id="dl_b36c2fa7374c41410724";
export const url=new URL("../icons/smart-home/doors-windows-furniture/king-bed/king-bed.svg?v=ed501733430d9d562a1041a2b0fa754e36a7b49f1b0d517af9e31b849b94f383",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
