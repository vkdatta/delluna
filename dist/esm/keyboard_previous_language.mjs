export const name="keyboard_previous_language";
export const id="dl_bc01e6cba2c278cbcbe0";
export const url=new URL("../icons/devices/computers/keyboard_previous_language/keyboard_previous_language.svg?v=96a1561ac9aee4a97fa256eac822f478f4e91dbf9f6ebaa4e66baca63595cebc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
