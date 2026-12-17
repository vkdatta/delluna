export const name="chess_pawn-bold";
export const id="dl_6bca320f781d48d191b5";
export const url=new URL("../icons/icons/chess_pawn/chess_pawn-bold.svg?v=862e6abc0f0c11386056896b1ca2d9a73718c3c08ba0ab353a76879646ccab33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
