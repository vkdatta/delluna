export const name="right-panel-close";
export const id="dl_8a823a22a516030d402b";
export const url=new URL("../icons/ui/layout-panels/right-panel-close/right-panel-close.svg?v=8811569177f7d51b9e08f7b78e0354c36fecd0f40b4d9072b18b36496755d99b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
