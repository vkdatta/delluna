export const name="left-panel-close";
export const id="dl_8e9b9d903eb224aa86f9";
export const url=new URL("../icons/ui/layout-panels/left-panel-close/left-panel-close.svg?v=4ad99d4b17268d13b6239ddf69ea1fb8905cf1000c655b813d5f4d4f415c0a63",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
