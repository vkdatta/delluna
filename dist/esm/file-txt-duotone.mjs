export const name="file-txt-duotone";
export const id="dl_da13f64d0e9f4eb09bc6";
export const url=new URL("../icons/files-storage/files/file-txt/file-txt-duotone.svg?v=e2937d68bf14ae7af48567b0849df4d34e8d3b1a82a0a1589459675b5cd22614",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
