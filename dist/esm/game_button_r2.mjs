export const name="game_button_r2";
export const id="dl_914d080d1fb3d0edbe41";
export const url=new URL("../icons/leisure/games-toys/game_button_r2/game_button_r2.svg?v=4d4cec582b76bb90705939f8683ac6d6a169ef8ea819fcc3142bab604e9cf7d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
