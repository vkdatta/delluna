export const name="file-plus-corner";
export const id="dl_59a1d3ff2e3047b39869";
export const url=new URL("../icons/files-storage/files/file-plus-corner/file-plus-corner.svg?v=d5b0f6abe355bfc9b21e2362589e2025f4d06c36f63e160c93b7ce37ce032779",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
