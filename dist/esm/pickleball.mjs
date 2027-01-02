export const name="pickleball";
export const id="dl_ab629de6a941d7495e5b";
export const url=new URL("../icons/leisure/sports/pickleball/pickleball.svg?v=222067e9e80baf9df0a551b25f6ea2fe52c71412d6bcb2a6301a5b01993cdd96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
