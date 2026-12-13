export const name="number-square-six-bold";
export const id="dl_52ba211dff7a433a93b6";
export const url=new URL("../icons/math/numbers/number-square-six/number-square-six-bold.svg?v=7b5685a33f7cfccac04837b4caff2a77b5fb8a80b84740e487941b7903192fdb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
