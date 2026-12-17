export const name="megaphone-simple-bold";
export const id="dl_98d3b1a75e2144929346";
export const url=new URL("../icons/communication/chat-messages/megaphone-simple/megaphone-simple-bold.svg?v=a5484baa15725b62620e590073e710bbfe2f8b1bc9f616b6cfbbf5df1ae8bef2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
