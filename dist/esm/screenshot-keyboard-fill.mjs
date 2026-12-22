export const name="screenshot-keyboard-fill";
export const id="dl_5613b380036cc8c12864";
export const url=new URL("../icons/mobile/screen-display/screenshot-keyboard/screenshot-keyboard-fill.svg?v=ec8965af927125ba020f497196214d8ff6d64ca81ef71657c8a6905158217c3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
