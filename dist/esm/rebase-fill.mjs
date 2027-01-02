export const name="rebase-fill";
export const id="dl_ae274058616da5db6f7c";
export const url=new URL("../icons/development/code/rebase/rebase-fill.svg?v=4788b6bb143bef6b684a79969dcc4f1b49990edc1c228fdeda0516cb75ccdd3a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
