export const name="keyboard_double_arrow_left";
export const id="dl_56d7770270df3494187d";
export const url=new URL("../icons/arrows/chevrons-carets/keyboard_double_arrow_left/keyboard_double_arrow_left.svg?v=a856d189ef11a93c7b969631befd3b0bf27bdad1fbf393da4bc9309f64a89076",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
