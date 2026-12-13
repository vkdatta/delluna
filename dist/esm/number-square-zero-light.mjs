export const name="number-square-zero-light";
export const id="dl_8ece224898304ecbbaa6";
export const url=new URL("../icons/math/numbers/number-square-zero/number-square-zero-light.svg?v=82a5e22a5d4cf9abfa389afa3699d706e118ca7eeeca48106e9a2e5fe9c6050f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
