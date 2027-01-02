export const name="dialogs-fill";
export const id="dl_a8e8439bb5449895019c";
export const url=new URL("../icons/ui/layout-panels/dialogs/dialogs-fill.svg?v=fc7f7000ba6e7af5204fbff1fa7f1d44f68e5eef046aa5752052eef5a0925d23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
