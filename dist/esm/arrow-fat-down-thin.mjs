export const name="arrow-fat-down-thin";
export const id="dl_71ea3f4ead084e44a7e2";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-down/arrow-fat-down-thin.svg?v=f4f28a3fc775f82337607678c0579d02b8908297564946d650ba8e1f46746cc4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
