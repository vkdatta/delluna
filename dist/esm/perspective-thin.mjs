export const name="perspective-thin";
export const id="dl_ec6cbea1377d41d2aa04";
export const url=new URL("../icons/drawing-design/color-effects/perspective/perspective-thin.svg?v=f7a65b1f5b58ff1a78d60f13e8985831ac693f21d1fa3825641f1c0f15124e26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
