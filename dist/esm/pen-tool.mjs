export const name="pen-tool";
export const id="dl_4dbbb0fc445342088016";
export const url=new URL("../icons/drawing-design/drawing-tools/pen-tool/pen-tool.svg?v=9ed66e786aa8a0148d0fd81f57c5d1d47679cdc2c1c7550b9bcdfb6ddaac0922",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
