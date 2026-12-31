export const name="stop-duotone";
export const id="dl_fbb8ed10b3fbdb7a581a";
export const url=new URL("../icons/media/playback-controls/stop/stop-duotone.svg?v=b27b345a9ddd09b09cfad1a3b796b215275e1a906a011f24fa52a319b3a58ef5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
