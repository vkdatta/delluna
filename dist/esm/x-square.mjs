export const name="x-square";
export const id="dl_27f2182fa2a38baff67a";
export const url=new URL("../icons/math/operators/x-square/x-square.svg?v=738a6a6dcf10763a9f9a0bfb85c8e16f994af9068ddbe3b98cd62b61dce652c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
