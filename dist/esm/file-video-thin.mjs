export const name="file-video-thin";
export const id="dl_987b715a184148a48cd4";
export const url=new URL("../icons/files-storage/files/file-video/file-video-thin.svg?v=3b8494c46d9ad139e6fa8c675f8f68ee596a5572098805a33f081e9f05653e06",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
