export const name="cloud-slash-duotone";
export const id="dl_c04fe20964b74418b163";
export const url=new URL("../icons/files-storage/cloud/cloud-slash/cloud-slash-duotone.svg?v=8df8d801a0e37bd54d285f414804462e3ab4b67cf6521b4d0a924b0224cd240f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
