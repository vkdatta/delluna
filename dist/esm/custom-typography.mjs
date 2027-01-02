export const name="custom-typography";
export const id="dl_fbf4c916caeeeca0ef55";
export const url=new URL("../icons/text-editing/headings-fonts/custom-typography/custom-typography.svg?v=1b2258d9cdbed73b04763218a15bb6612ffaa2ba4d423b817c9466354ca6ec07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
