export const name="horizontal_distribute";
export const id="dl_3ef69a6137079d7846a6";
export const url=new URL("../icons/ui/alignment-distribution/horizontal_distribute/horizontal_distribute.svg?v=d414d7661c7d73a1956ed408d0de9e4555cd713b5a5f94fb9094db20fb0cfc08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
