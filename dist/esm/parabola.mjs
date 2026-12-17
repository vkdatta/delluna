export const name="parabola";
export const id="dl_9f42c9764f804d7abd2a";
export const url=new URL("../icons/math/functions-calculus/parabola/parabola.svg?v=a5f45221fd93416e99a01da18fa8ae6b363451d1754ab31b5736f075b57baaf7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
