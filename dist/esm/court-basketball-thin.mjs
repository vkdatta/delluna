export const name="court-basketball-thin";
export const id="dl_a1b40658424745e1a389";
export const url=new URL("../icons/leisure/sports/court-basketball/court-basketball-thin.svg?v=f98ec887a5c9768b4d21b07397e3365fe3ea8ee5a05a9354198e35ef331fbf61",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
