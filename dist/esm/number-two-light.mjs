export const name="number-two-light";
export const id="dl_826feccf59484b3baf0e";
export const url=new URL("../icons/math/numbers/number-two/number-two-light.svg?v=ff966dd07eae5013347a7439413206ac8c5d0ca85489b2bf8ff3779c0477a771",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
