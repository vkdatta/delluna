export const name="text-h-four-light";
export const id="dl_d231dfee85e65d083b90";
export const url=new URL("../icons/text-editing/headings-fonts/text-h-four/text-h-four-light.svg?v=57e96df87b6c7745816b9a57f690a324fa11ce72539b7d2b9cf3faeec7109350",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
