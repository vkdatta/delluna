export const name="chevrons-left-right";
export const id="dl_b2fd1af1176e4b199c6b";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right/chevrons-left-right.svg?v=8c3cd21bc52fb5be557248d291e87c5e2c7342f3cd978530f9e938545b05f62c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
