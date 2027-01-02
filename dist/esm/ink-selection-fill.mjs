export const name="ink-selection-fill";
export const id="dl_9f8153143e88e924cb19";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-selection/ink-selection-fill.svg?v=298ebf99440dac7c0ede215c19340dc526d37c61b207424c287d8ae5a60922c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
