export const name="ink_eraser_off";
export const id="dl_22c43b54914ebf75cb83";
export const url=new URL("../icons/drawing-design/drawing-tools/ink_eraser_off/ink_eraser_off.svg?v=5fa5bebd8dc63b67c04b41a1ec916e70aee6841f354031f1b713c9156b7ca796",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
