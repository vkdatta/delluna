export const name="steering-wheel-cool";
export const id="dl_92cf91249e2127bca813";
export const url=new URL("../icons/transport/cars-road/steering-wheel-cool/steering-wheel-cool.svg?v=e6763af89d92ee96d460961c14921ac8a6e1ee8993aa2e567bdd7e7fcafa29ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
