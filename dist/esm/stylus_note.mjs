export const name="stylus_note";
export const id="dl_f501a5f2adaae594795f";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus_note/stylus_note.svg?v=ed0eb81e6398c1c10cb73b2fbd8c4195ec8b7b0f0758435b01e7a2e213836a3a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
