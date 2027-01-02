export const name="command-bold";
export const id="dl_9658d40975b840219427";
export const url=new URL("../icons/development/code/command/command-bold.svg?v=b743fc31d32c33e797b8e44e83134f96dae5a9ee4e118f85c6503c8eae84c924",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
