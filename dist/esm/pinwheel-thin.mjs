export const name="pinwheel-thin";
export const id="dl_3c268ecc7c21403d9748";
export const url=new URL("../icons/leisure/games-toys/pinwheel/pinwheel-thin.svg?v=99755b92786f0af080eeb0bc3f3b563d6f3885fae147b7f06096b8d0a17cc22a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
