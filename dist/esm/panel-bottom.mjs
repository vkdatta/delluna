export const name="panel-bottom";
export const id="dl_7e0e7e6eb75a454d8028";
export const url=new URL("../icons/ui/layout-panels/panel-bottom/panel-bottom.svg?v=e3f6790e0e57414a41dee03986f161118a3be2e6beb0780d18e621792dd9bb25",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
