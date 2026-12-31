export const name="puzzle-piece-bold";
export const id="dl_85447ea816b144a78646";
export const url=new URL("../icons/leisure/games-toys/puzzle-piece/puzzle-piece-bold.svg?v=91ecba3ea1531d9d5074723ea66ed1c15116902012103068af4f3918c2f2529a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
