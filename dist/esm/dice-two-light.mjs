export const name="dice-two-light";
export const id="dl_3a4ad1cad61048d29ca4";
export const url=new URL("../icons/leisure/games-toys/dice-two/dice-two-light.svg?v=7fd0fed4d2d07639fa4726cc48aa33fe5cafe079fd46358725f8b48503240c69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
