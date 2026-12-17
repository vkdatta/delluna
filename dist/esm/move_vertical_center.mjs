export const name="move_vertical_center";
export const id="dl_2db11c93fa9cf598962a";
export const url=new URL("../icons/arrows/move-resize/move_vertical_center/move_vertical_center.svg?v=cac344686a33254a19eb9a7ae3665cae2fdcd974b6be366b422a4f40909f72a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
