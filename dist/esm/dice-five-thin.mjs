export const name="dice-five-thin";
export const id="dl_2346f9883b2a440e8f99";
export const url=new URL("../icons/leisure/games-toys/dice-five/dice-five-thin.svg?v=46e0369ec1f7e124a33b4886b94def9aca4d079825acfc78bff12b9c8a562bc1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
