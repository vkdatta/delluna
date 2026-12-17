export const name="dice-4";
export const id="dl_d6035fa417e343489677";
export const url=new URL("../icons/leisure/games-toys/dice-4/dice-4.svg?v=0396a01b75f7c8b3974f2e8b08be7a9faf7f001b889a3c7947730dc5f9f589a5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
