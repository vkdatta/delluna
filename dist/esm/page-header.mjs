export const name="page-header";
export const id="dl_b0cb4526c88e1e55aa93";
export const url=new URL("../icons/files-storage/documents-notes/page-header/page-header.svg?v=a513f42c40eb8ece071d3c52074819ae18a699e63ebc3d5b04edeba535dbbbab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
