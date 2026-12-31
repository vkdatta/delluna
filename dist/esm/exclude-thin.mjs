export const name="exclude-thin";
export const id="dl_31ab8180f4134b838773";
export const url=new URL("../icons/math/functions-calculus/exclude/exclude-thin.svg?v=4bc0b9aacf7933fc4629a19dd14481c0f430628db87a0af9ca97432b7e1dd718",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
