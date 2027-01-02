export const name="taunt-fill";
export const id="dl_38d1849d55473dcf2c45";
export const url=new URL("../icons/leisure/games-toys/taunt/taunt-fill.svg?v=f06ff48b1b46f6e1ff6ed6835de2a0d11e6beb185dce878702e1a0e64ed9b6f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
