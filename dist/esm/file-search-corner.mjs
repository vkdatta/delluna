export const name="file-search-corner";
export const id="dl_ddf05c210cb34cc39ccf";
export const url=new URL("../icons/files-storage/files/file-search-corner/file-search-corner.svg?v=c1c0e59a1f1778c894e98609f89956b46f3e83ca416fafe3ce1daa63e3bc99a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
