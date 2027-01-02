export const name="playing-cards";
export const id="dl_7c4c2991707378dc5484";
export const url=new URL("../icons/leisure/games-toys/playing-cards/playing-cards.svg?v=eeca7a2b70b1fedb1925f83722dd85842a39ad787a2a6a44bdf617a8c36de9f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
