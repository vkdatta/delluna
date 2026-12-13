export const name="cube-focus-thin";
export const id="dl_de39a21d7d254ed7bce0";
export const url=new URL("../icons/shapes/basic-shapes/cube-focus/cube-focus-thin.svg?v=2b0cf31353c59aeeec53810fe585faaefa561654b969b6824fae6b24d89c8402",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
