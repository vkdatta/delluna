export const name="fork-chart-fill";
export const id="dl_24c070570e9bbe959c5b";
export const url=new URL("../icons/development/version-control/fork-chart/fork-chart-fill.svg?v=c8d9bddfb3b030f7b7c52355881cdd74455ae932dcf205b3f999e1efef2d44ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
