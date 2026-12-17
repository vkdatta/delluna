export const name="file-code";
export const id="dl_c8f6a673caac421e9aef";
export const url=new URL("../icons/files-storage/files/file-code/file-code.svg?v=fda4885ac428f491fb44adea0f8aed6d705dd256e1b9d455f9d83b354df303bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
