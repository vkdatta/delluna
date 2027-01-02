export const name="measuring-tape";
export const id="dl_b25fc4b16256e9d22b80";
export const url=new URL("../icons/tools-energy/hand-tools/measuring-tape/measuring-tape.svg?v=6ac72a0922f6e7d4d44293949b3f0ceefae237f97159177dac72c75ee6ebc7fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
