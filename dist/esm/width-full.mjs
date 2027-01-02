export const name="width-full";
export const id="dl_93f4e8625dab329f1b0c";
export const url=new URL("../icons/ui/layout-panels/width-full/width-full.svg?v=65d135523a256bdf59b00864a4b60f522ecc5778a99c4fadef2c5f1da35a7c0b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
