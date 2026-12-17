export const name="keyboard_double_arrow_up";
export const id="dl_01158aff499ed200761f";
export const url=new URL("../icons/arrows/chevrons-carets/keyboard_double_arrow_up/keyboard_double_arrow_up.svg?v=44d33b19051202d2778e0b4a0ce773697b65472776dbfb3a2f75f49c573a78dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
