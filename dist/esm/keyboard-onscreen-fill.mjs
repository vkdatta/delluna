export const name="keyboard-onscreen-fill";
export const id="dl_fec23879a81a5f52a246";
export const url=new URL("../icons/devices/computers/keyboard-onscreen/keyboard-onscreen-fill.svg?v=5ed6989bf111e4c546cb20586b0f86af3b30fff10d566560232e738b84fb7446",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
