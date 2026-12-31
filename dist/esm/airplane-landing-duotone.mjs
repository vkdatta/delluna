export const name="airplane-landing-duotone";
export const id="dl_832a965a5e32425d9315";
export const url=new URL("../icons/transport/air-sea/airplane-landing/airplane-landing-duotone.svg?v=a40e2e27750b28e17564212c6c757d36ee499c1e3c601c2b5a3b24084839b646",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
