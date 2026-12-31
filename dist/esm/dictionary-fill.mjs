export const name="dictionary-fill";
export const id="dl_cd92c4cb587dae2b065d";
export const url=new URL("../icons/text-editing/headings-fonts/dictionary/dictionary-fill.svg?v=16cfe10b72bd4231db02fe16168308b7b4eedae2844c8fd1589f5cfcf73331fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
