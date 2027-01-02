export const name="fork-right-fill";
export const id="dl_e0e593543682b55cf035";
export const url=new URL("../icons/development/version-control/fork-right/fork-right-fill.svg?v=7817cbda96efcc0f2b68ab95d981d3907fba2fb8eac098d0bf9e4b4766ec2005",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
