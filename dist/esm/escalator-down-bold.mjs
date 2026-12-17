export const name="escalator-down-bold";
export const id="dl_3a1039ab22164137b794";
export const url=new URL("../icons/smart-home/doors-windows-furniture/escalator-down/escalator-down-bold.svg?v=ad0248ac365922c7db4aa4f0666caf75dee2871aa40b408d6ed0e420d154f135",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
