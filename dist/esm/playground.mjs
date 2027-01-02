export const name="playground";
export const id="dl_d63da7effe8173456d96";
export const url=new URL("../icons/leisure/games-toys/playground/playground.svg?v=1d0b1bf07d4b3059d51def3e7c3ebcce6942a637fc4ae4e06c65db76fe16b50d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
