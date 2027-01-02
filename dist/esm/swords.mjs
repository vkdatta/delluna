export const name="swords";
export const id="dl_f2a9afc729eeb4fe64dc";
export const url=new URL("../icons/leisure/games-toys/swords/swords.svg?v=315ec5f2a1b3764f54b62e6d2d4e3489501ea26b7f77704cae3bac34ec65dad5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
