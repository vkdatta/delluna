export const name="corner-up-left";
export const id="dl_7f8b48209cd9467b9b78";
export const url=new URL("../icons/arrows/turns-curves/corner-up-left/corner-up-left.svg?v=a1bca26450a1006493e52082632e9baa401a560f702eef00c5fb6a42d0dc1ff4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
