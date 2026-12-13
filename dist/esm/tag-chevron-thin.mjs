export const name="tag-chevron-thin";
export const id="dl_97318784866267ade6fe";
export const url=new URL("../icons/finance-commerce/shopping-retail/tag-chevron/tag-chevron-thin.svg?v=65abcc32967f3f7146dbc52b5037069a5ed2eb315819277aebda14034b8fa852",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
