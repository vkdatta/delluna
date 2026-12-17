export const name="caret-double-down-fill";
export const id="dl_49b05128a8e54f59ba25";
export const url=new URL("../icons/arrows/chevrons-carets/caret-double-down/caret-double-down-fill.svg?v=e2683bd9c3b0209b97927faa19598df46e9355f3caac7a2aa631c185f4ec5105",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
