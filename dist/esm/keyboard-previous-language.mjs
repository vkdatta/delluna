export const name="keyboard-previous-language";
export const id="dl_bc01e6cba2c278cbcbe0";
export const url=new URL("../icons/devices/computers/keyboard-previous-language/keyboard-previous-language.svg?v=997e058fc3fe63322d9993ae4c20a8ec23862823e876efdf9d6318463cb6d1f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
