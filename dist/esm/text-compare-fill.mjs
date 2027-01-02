export const name="text-compare-fill";
export const id="dl_6e128da94fecab3376e0";
export const url=new URL("../icons/text-editing/headings-fonts/text-compare/text-compare-fill.svg?v=70c0322b8d92d52f7ac35eaab67bf9cc20f94b95ece8d782db120c60712eda33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
