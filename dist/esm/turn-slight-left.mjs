export const name="turn-slight-left";
export const id="dl_61b3ce5ea0b9291de342";
export const url=new URL("../icons/arrows/turns-curves/turn-slight-left/turn-slight-left.svg?v=3640856a92459f2f1501333ea82eb553c591e4967b4bc104b73b9e8f3956fed3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
