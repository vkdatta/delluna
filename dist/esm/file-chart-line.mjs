export const name="file-chart-line";
export const id="dl_177f0ca7f7e94bce8278";
export const url=new URL("../icons/files-storage/files/file-chart-line/file-chart-line.svg?v=c64ad9c46a0628b94aa497ddd980f80292afd9a16f5a2b6d7cee1f39e79663eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
