export const name="puzzle-piece-thin";
export const id="dl_6217985940b14db4ae0b";
export const url=new URL("../icons/leisure/games-toys/puzzle-piece/puzzle-piece-thin.svg?v=26eab47894df0bb662048feae6ffbf3d3500393b02bdc4e49a1227473572be4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
