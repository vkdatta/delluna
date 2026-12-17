export const name="dice-5";
export const id="dl_6324d3606f534fbea30c";
export const url=new URL("../icons/leisure/games-toys/dice-5/dice-5.svg?v=ae897ff3dcc34090b523798a3674cc840bd3958e1f66c27124d4d8fd1d2f172f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
