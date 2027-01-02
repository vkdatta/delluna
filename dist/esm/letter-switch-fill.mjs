export const name="letter-switch-fill";
export const id="dl_1018805206fb5527634b";
export const url=new URL("../icons/text-editing/headings-fonts/letter-switch/letter-switch-fill.svg?v=bf1f76afad63c987a6b3ecdb24a88dd5414f1f339b91da629c5b0385c3d54d53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
