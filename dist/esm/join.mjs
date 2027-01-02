export const name="join";
export const id="dl_284aba2f5e362b324538";
export const url=new URL("../icons/math/functions-calculus/join/join.svg?v=65e4e2beb1f9b472493b240b68163689025ab57533d02fc782c9865d488786e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
