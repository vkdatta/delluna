export const name="move_selection_down";
export const id="dl_d9fb6b38f570c493bab7";
export const url=new URL("../icons/arrows/move-resize/move_selection_down/move_selection_down.svg?v=a047818ab24575e3dffa8e375e7c6edf6adf83394cffad449047aa5cee73baba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
