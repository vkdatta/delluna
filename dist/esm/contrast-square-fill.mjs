export const name="contrast-square-fill";
export const id="dl_a325309bb34978bc8067";
export const url=new URL("../icons/ui/display-theme/contrast-square/contrast-square-fill.svg?v=d08be07db75d8996ac9633043b55fb68eae976a030b1c70fd09776ee866e7a62",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
