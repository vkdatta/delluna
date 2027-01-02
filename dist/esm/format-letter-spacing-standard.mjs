export const name="format-letter-spacing-standard";
export const id="dl_b04f080cf2038299d738";
export const url=new URL("../icons/text-editing/formatting/format-letter-spacing-standard/format-letter-spacing-standard.svg?v=0d6f01adaef7f970cd26395c6df018135ae1fffba53f2fda6025337b7eb2c38a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
