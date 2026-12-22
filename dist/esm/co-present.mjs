export const name="co-present";
export const id="dl_0d5adbc7041a30612126";
export const url=new URL("../icons/ui/layout-panels/co-present/co-present.svg?v=a9385edeff7a7ddb725746c41aba816f60a67e50a213f488074bf4ac8a09ec33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
