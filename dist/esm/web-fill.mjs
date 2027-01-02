export const name="web-fill";
export const id="dl_16a76841393501d0587b";
export const url=new URL("../icons/ui/windows-tabs/web/web-fill.svg?v=bb020532b586bd6ab5160de305f14bca69198361b429f5097337346456cc71a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
