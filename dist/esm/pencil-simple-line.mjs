export const name="pencil-simple-line";
export const id="dl_4c330efbf5434b34b84b";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-simple-line/pencil-simple-line.svg?v=1917196d436f1da1fd17acb9c0641a190f5abee18c8f8a96075562377ff0c7a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
