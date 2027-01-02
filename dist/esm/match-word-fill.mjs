export const name="match-word-fill";
export const id="dl_f95540ea17ecf30107de";
export const url=new URL("../icons/text-editing/headings-fonts/match-word/match-word-fill.svg?v=454b4884a5e1602e422ba83f5e70a053481b72dd2c198d0707044f1d5a3d3861",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
