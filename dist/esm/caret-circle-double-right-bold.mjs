export const name="caret-circle-double-right-bold";
export const id="dl_4422c6b52a644b95b143";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-double-right/caret-circle-double-right-bold.svg?v=e4be87deaa8cb8c8259a5ff72f35327064e0ba0f6f0e072f4a8be9cb39520bb3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
