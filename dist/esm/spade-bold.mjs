export const name="spade-bold";
export const id="dl_42cd6bc63055d7ee1ff1";
export const url=new URL("../icons/leisure/games-toys/spade/spade-bold.svg?v=feabe10332042fdc1320679e4847e306a38b52038691c6fab5967ff255f4ff2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
