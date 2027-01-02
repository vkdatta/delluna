export const name="mitre";
export const id="dl_8fbc45fdaf5b05e9bd4f";
export const url=new URL("../icons/math/functions-calculus/mitre/mitre.svg?v=9212ca8c3d483156162b6e92348c46bbe26208880cc2788aca2bb015d2b045f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
