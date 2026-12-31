export const name="tally-5";
export const id="dl_8d99c949c39e4af6b4b6";
export const url=new URL("../icons/math/numbers/tally-5/tally-5.svg?v=37c7498714d3b89badd28bec8113979fb0c0ddbc3db918ea0b4b3c9830c5ca16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
