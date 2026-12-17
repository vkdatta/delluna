export const name="chess_pawn-thin";
export const id="dl_4007eef2122340558c27";
export const url=new URL("../icons/icons/chess_pawn/chess_pawn-thin.svg?v=fae9ffa5dbe0f3bc7d2a227ff2d2d94601bac3841165d73ac42aab9b8e093303",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
