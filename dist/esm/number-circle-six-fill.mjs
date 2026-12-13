export const name="number-circle-six-fill";
export const id="dl_ece58bdc7ab84d728f22";
export const url=new URL("../icons/math/numbers/number-circle-six/number-circle-six-fill.svg?v=2a24b5103f4abf0e40da38f5f4437a3a6fb83ef6004f351d7b0a0d573e801657",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
