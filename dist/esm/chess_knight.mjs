export const name="chess_knight";
export const id="dl_ec161b21e2bd44b1af0e";
export const url=new URL("../icons/icons/chess_knight/chess_knight.svg?v=bd2121609322d64cdcf85cc794910723e67a359010ac6ad84749a1985ad539f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
