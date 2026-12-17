export const name="check_box";
export const id="dl_ddd884a9fd836fb0374e";
export const url=new URL("../icons/ui/selection-controls/check_box/check_box.svg?v=fc99af59338e80456a250adffa66c92ec18e39c1afcfc6eee3330d3b9b6a4280",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
