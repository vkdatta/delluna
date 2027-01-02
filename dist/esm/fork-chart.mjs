export const name="fork-chart";
export const id="dl_b78b57cf1fc0d6fb8c69";
export const url=new URL("../icons/development/version-control/fork-chart/fork-chart.svg?v=a4518dc9a59e459d6f9ed13bb72dee6f958a52865eec008c032bcbcc3e679cb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
