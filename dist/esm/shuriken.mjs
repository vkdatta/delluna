export const name="shuriken";
export const id="dl_a0f935f76cea427295bc";
export const url=new URL("../icons/leisure/games-toys/shuriken/shuriken.svg?v=6ce832b9df9afe16b28b6bfc87bb0cf6065a9dde2103cc570727868591455ae9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
