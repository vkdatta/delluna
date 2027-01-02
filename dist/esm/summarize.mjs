export const name="summarize";
export const id="dl_4d3051fe427e4fe2aeac";
export const url=new URL("../icons/text-editing/headings-fonts/summarize/summarize.svg?v=39108b7e0ef2f5706f28aee0f368d8639136e943e6ba791db699558facda73bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
