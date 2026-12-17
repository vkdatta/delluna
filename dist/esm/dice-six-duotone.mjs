export const name="dice-six-duotone";
export const id="dl_4a5c4fe1833b4503ae9a";
export const url=new URL("../icons/leisure/games-toys/dice-six/dice-six-duotone.svg?v=dcd1964c64e21c0b53a4d9bd30b6a3ec90d5296cae69791fa610240516557042",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
