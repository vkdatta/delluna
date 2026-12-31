export const name="peace";
export const id="dl_38dfd4a0df554ec1a837";
export const url=new URL("../icons/symbols/religion-culture/peace/peace.svg?v=4ca5e4c0bed563a082b65e71f9992276c980ee07e948772b296e89b3e13ec167",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
