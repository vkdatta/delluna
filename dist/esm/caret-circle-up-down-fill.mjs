export const name="caret-circle-up-down-fill";
export const id="dl_53cf6dae6fc7480a9f2a";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-up-down/caret-circle-up-down-fill.svg?v=b6a63c4daad1b7d46fb1eb5310892e82001c3a4e4c9b5e73bfdd7ed4c80b08e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
