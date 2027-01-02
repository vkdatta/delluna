export const name="casino";
export const id="dl_2bd11013ac44cf00da29";
export const url=new URL("../icons/leisure/games-toys/casino/casino.svg?v=9cd29c1aef2de063d643c155edc38c42504f38b3925e77c8e184402b4afb10ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
