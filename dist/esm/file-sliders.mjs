export const name="file-sliders";
export const id="dl_6612caf8e7c340d0957f";
export const url=new URL("../icons/files-storage/files/file-sliders/file-sliders.svg?v=55d449245a051fdbbe2a85462dbf23c646fbc91a0ab23bcd52d2a45ab71e6424",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
