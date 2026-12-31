export const name="chess-pawn-fill";
export const id="dl_e28b94ef46c44be7bb73";
export const url=new URL("../icons/icons/chess-pawn/chess-pawn-fill.svg?v=470f9a42bef97079a485e3ea5aa97284b0cbef77a2376444f554f784c1d24162",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
