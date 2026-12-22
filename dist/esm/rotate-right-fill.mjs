export const name="rotate-right-fill";
export const id="dl_2946c80bccc92e685abc";
export const url=new URL("../icons/arrows/swap-sync/rotate-right/rotate-right-fill.svg?v=818d4aede58870eefa29a2f79dd306685b69c9fd5df1c9d5e3a2f63a925877fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
