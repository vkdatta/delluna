export const name="move-horizontal";
export const id="dl_9879786fd3814a77b1f7";
export const url=new URL("../icons/arrows/move-resize/move-horizontal/move-horizontal.svg?v=780ba0bbfe818ff5ff67b0ad2a61cf962fa0a8ee8c29b1e219585eeea1ddab76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
