export const name="tray-arrow-up";
export const id="dl_62435559f1368e8e2ffb";
export const url=new URL("../icons/files-storage/documents-notes/tray-arrow-up/tray-arrow-up.svg?v=2073e95049dd76d7e7ab2d80689eb5d12a2be3ae68e1cefe2674d118f9c261c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
