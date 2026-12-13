export const name="number-circle-two-fill";
export const id="dl_9ce49909428842f58661";
export const url=new URL("../icons/math/numbers/number-circle-two/number-circle-two-fill.svg?v=a6e46207a64885e157631e94342f073ba018041862a5d196525b40e97cd9de08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
