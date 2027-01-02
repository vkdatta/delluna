export const name="tab";
export const id="dl_d09146c110da38a99839";
export const url=new URL("../icons/ui/windows-tabs/tab/tab.svg?v=32ca75154503609875e272b08156ece472212d3daaea6341fd0c328ba4a5193c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
