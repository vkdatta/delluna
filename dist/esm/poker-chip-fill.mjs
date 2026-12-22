export const name="poker-chip-fill";
export const id="dl_695ba006b4a54f1d9928";
export const url=new URL("../icons/leisure/games-toys/poker-chip/poker-chip-fill.svg?v=2a0d8c2411f8c4d7038ea183d9b4249be17d2e6e96c71e451c6af706eb15c793",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
