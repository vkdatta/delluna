export const name="eject-simple";
export const id="dl_6b4b5a55b9ef45a6907c";
export const url=new URL("../icons/media/playback-controls/eject-simple/eject-simple.svg?v=f248066e39d13fd64fb6d0d47b7edfea94d9a869656bb7412fdbf56b00b473fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
