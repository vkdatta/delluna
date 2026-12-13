export const name="tray-arrow-down-duotone";
export const id="dl_40cc52cb8cbdb630b8c2";
export const url=new URL("../icons/files-storage/documents-notes/tray-arrow-down/tray-arrow-down-duotone.svg?v=ab71b50442e4c8273034d18b48321860406f74a9a3cc4fb306720857d795a94f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
