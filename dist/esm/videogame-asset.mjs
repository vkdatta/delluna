export const name="videogame-asset";
export const id="dl_3d8cafc47c52622e31b5";
export const url=new URL("../icons/leisure/games-toys/videogame-asset/videogame-asset.svg?v=66e32ffa97194afdca25c2f4ca758466d37b661f02b22fc8bd44e9d1f28e31d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
