export const name="paint-brush-broad-thin";
export const id="dl_d7aade96d3e04675b181";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-brush-broad/paint-brush-broad-thin.svg?v=85ff8f986434b256c71aa039b296855bf17692bc1abe3c6b6d355a3fc1eaf07a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
