export const name="ink-highlighter-move-fill";
export const id="dl_cd63f01334b1258e54b2";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-highlighter-move/ink-highlighter-move-fill.svg?v=3ebd8420385b7e1dfdb600037ddf0a303ac6a37780a1636a27a602e8589e4fd1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
