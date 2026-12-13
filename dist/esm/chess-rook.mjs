export const name="chess-rook";
export const id="dl_50fb32a0496846f586de";
export const url=new URL("../icons/leisure/games-toys/chess-rook/chess-rook.svg?v=7e2dcd0882e0db81128c24e21a50c4be4588c102dcc467b4f3c0a6f48f00211d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
