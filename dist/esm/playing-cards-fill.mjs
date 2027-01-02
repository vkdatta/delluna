export const name="playing-cards-fill";
export const id="dl_e33f765279a79dcf1055";
export const url=new URL("../icons/leisure/games-toys/playing-cards/playing-cards-fill.svg?v=e1e5cb712ae85baa389cd88837785db27f8daacc70270ee02a068b8bdbdc6c9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
