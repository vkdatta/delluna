export const name="pinwheel";
export const id="dl_579617bd44e94697bb73";
export const url=new URL("../icons/leisure/games-toys/pinwheel/pinwheel.svg?v=638a2b52ea6496c5df9fa3ec63007b60ca1c79d9f2a5075fc07001a610cbae12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
