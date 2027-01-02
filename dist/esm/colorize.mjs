export const name="colorize";
export const id="dl_8b72ba7747eddebd869d";
export const url=new URL("../icons/drawing-design/drawing-tools/colorize/colorize.svg?v=e4dd5a5d4985e5b8675cac1960a72fdf00abf1be17a56d1a3e8f4ff6085f9371",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
