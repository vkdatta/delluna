export const name="position_bottom_left-fill";
export const id="dl_b50b05ed7f672b9b8cef";
export const url=new URL("../icons/arrows/straight/position_bottom_left/position_bottom_left-fill.svg?v=e0c26fd9124667c0a9a89095102f6286ef66e4985e9d5add7a50a33783198667",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
