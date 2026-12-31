export const name="boules";
export const id="dl_d506e3d31d804698882a";
export const url=new URL("../icons/leisure/sports/boules/boules.svg?v=40f6f5d15a7073af5ed7e3aeda0399116f900062e51f2a8285b8c73a2333041f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
