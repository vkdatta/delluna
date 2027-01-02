export const name="climate-mini-split";
export const id="dl_b0afd9031a8f183429f3";
export const url=new URL("../icons/ui/layout-panels/climate-mini-split/climate-mini-split.svg?v=b4aaa74e5e8103beef2437ab9d6a4223e3287423029fa708cb777d4f5d5b9f3a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
