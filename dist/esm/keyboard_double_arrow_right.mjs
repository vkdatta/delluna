export const name="keyboard_double_arrow_right";
export const id="dl_9a0d1129cafe78edf916";
export const url=new URL("../icons/arrows/chevrons-carets/keyboard_double_arrow_right/keyboard_double_arrow_right.svg?v=4ab3b94c28e68a5cfa809b11f322da2ca53e39eba5d358ad6984bd9e2f9fc624",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
