export const name="dice-three-fill";
export const id="dl_607f3a56a87042139727";
export const url=new URL("../icons/leisure/games-toys/dice-three/dice-three-fill.svg?v=d6c8db5deb241245b8ff3e83023e7debc217ac26ef7181a23fba5dfd7e7c129c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
