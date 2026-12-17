export const name="stairs-fill";
export const id="dl_7eab94a26e00c8bc9bd6";
export const url=new URL("../icons/smart-home/doors-windows-furniture/stairs/stairs-fill.svg?v=02406d80a78c86d12ac82bdf6037c8ac1be8f6e94126c111eb8c38321216c51b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
