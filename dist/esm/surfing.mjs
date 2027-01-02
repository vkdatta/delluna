export const name="surfing";
export const id="dl_f06ba21455abbc8c35bd";
export const url=new URL("../icons/leisure/sports/surfing/surfing.svg?v=8e9a9e5642851d30cfe018c38bfaf764e14e7c58210fc51e023d27018f2b5694",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
