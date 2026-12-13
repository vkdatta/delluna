export const name="dice-five-bold";
export const id="dl_8d8d1896184d4d1aaf6f";
export const url=new URL("../icons/leisure/games-toys/dice-five/dice-five-bold.svg?v=9d1ca7cd3566eb3d1ebd12665c66f13a0e953c61c6a370b7f44607104fa6c0a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
