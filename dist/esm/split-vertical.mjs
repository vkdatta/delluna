export const name="split-vertical";
export const id="dl_eb05eb805025d3a2c6d8";
export const url=new URL("../icons/ui/layout-panels/split-vertical/split-vertical.svg?v=46936a4e4dfd8aa9db5776a57c4f46d5caaa660dcc3d66769b2cb3b3aad6538d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
