export const name="sports-rugby-fill";
export const id="dl_795ac1ed6d86755f274d";
export const url=new URL("../icons/leisure/sports/sports-rugby/sports-rugby-fill.svg?v=9310b31b41efe0ef50c07220b83230d3142ece282cae08fdfd37d64535b406b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
