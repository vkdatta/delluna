export const name="ink-highlighter-move";
export const id="dl_631c9415714ba04987ee";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-highlighter-move/ink-highlighter-move.svg?v=8a061e68df1b5f888dafced31fb2254ff79bc17d5cb8d0e177490bfed9a9d368",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
