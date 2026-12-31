export const name="star-thin";
export const id="dl_2c2ffc1d9b9e9800b255";
export const url=new URL("../icons/symbols/ratings-favorites/star/star-thin.svg?v=5197d618d64bedb10ad376d8b565a4272ceba1912070985ccabff413729c57bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
