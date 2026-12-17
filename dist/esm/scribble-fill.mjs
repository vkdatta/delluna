export const name="scribble-fill";
export const id="dl_1eb54471494a4f2568ed";
export const url=new URL("../icons/drawing-design/drawing-tools/scribble/scribble-fill.svg?v=0c543149523e083f28b5b034abcd4201f3b35b8b644c675efde7c28844696236",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
