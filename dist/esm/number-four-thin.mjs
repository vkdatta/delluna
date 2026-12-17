export const name="number-four-thin";
export const id="dl_95f4a96be2d846b79415";
export const url=new URL("../icons/math/numbers/number-four/number-four-thin.svg?v=0c4b4a5e7686b30f6ac92f511e0c8684901e846ec75263aba0d0faa9d67b0204",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
