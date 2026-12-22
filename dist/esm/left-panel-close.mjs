export const name="left-panel-close";
export const id="dl_8e9b9d903eb224aa86f9";
export const url=new URL("../icons/ui/layout-panels/left-panel-close/left-panel-close.svg?v=aeef850a5471f8948cd4c64dfa0b5b8a238749e48a39ebe8204251bfb34914bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
