export const name="fork-knife-duotone";
export const id="dl_054cc47c8a25439395df";
export const url=new URL("../icons/development/version-control/fork-knife/fork-knife-duotone.svg?v=e041753e7555d98ceb8d7f71d7b36fc572190d22440bbded87af3f080fa99e95",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
