export const name="keyboard_double_arrow_right-fill";
export const id="dl_8aa07b42221168b42268";
export const url=new URL("../icons/arrows/chevrons-carets/keyboard_double_arrow_right/keyboard_double_arrow_right-fill.svg?v=d5a7a5b060fce17f1c0da9870649487f2ba4490035a30a88a1e8f1981a15825a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
