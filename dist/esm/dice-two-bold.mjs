export const name="dice-two-bold";
export const id="dl_69192a9bf8f64760beb8";
export const url=new URL("../icons/leisure/games-toys/dice-two/dice-two-bold.svg?v=af4b950359b85407e44145002a4b71da0fb4bae208db099feda9c4171db9602a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
