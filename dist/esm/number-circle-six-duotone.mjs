export const name="number-circle-six-duotone";
export const id="dl_3db34140b7174ed7ba65";
export const url=new URL("../icons/math/numbers/number-circle-six/number-circle-six-duotone.svg?v=7522a5ccf446b06b89a4e3e27a1561f49ebcb88efd051c51e83a3a3732841490",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
