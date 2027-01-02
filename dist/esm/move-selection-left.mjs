export const name="move-selection-left";
export const id="dl_57b96c6a96f558f32771";
export const url=new URL("../icons/arrows/move-resize/move-selection-left/move-selection-left.svg?v=9a8f2c57a76818929cf5d91b40b5ab4e0ccc4ee78e4ecbb72f9191ba9efcd9a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
