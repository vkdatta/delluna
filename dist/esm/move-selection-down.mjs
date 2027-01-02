export const name="move-selection-down";
export const id="dl_d9fb6b38f570c493bab7";
export const url=new URL("../icons/arrows/move-resize/move-selection-down/move-selection-down.svg?v=86f4e9eec2152b3ae97a1627003cbb425632fa91ee4b6254787b05853379a123",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
