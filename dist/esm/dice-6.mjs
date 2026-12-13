export const name="dice-6";
export const id="dl_4b030d550ddc4536901c";
export const url=new URL("../icons/leisure/games-toys/dice-6/dice-6.svg?v=359357a1b000dbb43c04ac6790231bf26e1a9fd50686ffeece4826f14e071f6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
