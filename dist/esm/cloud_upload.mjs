export const name="cloud_upload";
export const id="dl_5673ca481d5b5ecba804";
export const url=new URL("../icons/files-storage/cloud/cloud_upload/cloud_upload.svg?v=6067f23e8121aae6e358397d68b0192125e8ff1409f158d4dccce8f059f46500",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
