const {test,before,after}=require("node:test");
const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const {resolve}=require("node:path");
const fs=require("node:fs");
const zlib=require("node:zlib");
const ns="http://schemas.openxmlformats.org/wordprocessingml/2006/main";
const xml=text=>'<w:document xmlns:w="'+ns+'"><w:body><w:p><w:r><w:t>'+text+'</w:t></w:r></w:p></w:body></w:document>';
function part(text,name="word/document.xml",method=8,flags=0) {
  const h=Buffer.alloc(30),raw=Buffer.from(text);
  const data=method===8?zlib.deflateRawSync(raw):raw;
  h.writeUInt32LE(0x04034b50);
  h.writeUInt16LE(20,4);
  h.writeUInt16LE(flags,6);
  h.writeUInt16LE(method,8);
  h.writeUInt32LE(zlib.crc32(raw),14);
  h.writeUInt32LE(data.length,18);
  h.writeUInt32LE(raw.length,22);
  h.writeUInt16LE(name.length,26);
  return Buffer.concat([h,Buffer.from(name),data]);
}
let browser,page;
const network=[];
before(async()=>{
  browser=await chromium.launch(process.env.EDGE ? {channel:"msedge"} : {});
  page=await browser.newPage();
  page.on("request",req=>{if(!req.url().startsWith("file:")) network.push(req.url())});
  page.setDefaultTimeout(4000);
});
after(async()=>{await browser?.close();assert.deepEqual(network,[])});
const load=()=>page.goto(pathToFileURL(resolve("index.html")).href);
async function read(buffer,ok=true,name="sample.docx"){
  await load();
  await page.setInputFiles("#file",{name,mimeType:"application/octet-stream",buffer});
  await page.waitForFunction(()=>!busy);
  assert.equal(await page.isVisible("#result"),ok,await page.textContent("#status"));
  return page.textContent(ok?"#preview":"#status");
}
test("raw deflate, Unicode, escaping and tabs without a directory", async()=>{
  assert.equal(await read(part(xml("नमस्ते &amp; &lt;script&gt;</w:t><w:tab/><w:t>🌿"))),"नमस्ते & <script>\t🌿");
  assert.match(await page.textContent("#report"),/checksum matched/);
});
test("stored XML, multiple parts and unrelated entries",async()=>{
  const value=await read(Buffer.concat([part(xml("private"),"../word/document.xml"),part(xml("Title"),"word/header1.xml"),part(xml("Body"),undefined,0)]));
  assert.match(value,/Body[\s\S]*Title/);
  assert.doesNotMatch(value,/private/);
});
test("truncated XML preserves completed paragraphs",async()=>{
  assert.equal(await read(part(xml("saved").slice(0,-12))),"saved");
  assert.match(await page.textContent("#report"),/partial/);
});
test("checksum mismatch",async()=>{
  const data=part(xml("test"));
  data.writeUInt32LE(0,14);
  await read(data);
  assert.match(await page.textContent("#report"),/review needed/);
});
test("damaged main part does not hide intact footer",async()=>{
  const data=Buffer.concat([part("broken"),part(xml("footer"),"word/footer1.xml")]);
  assert.equal(await read(data),"footer");
  assert.match(await page.textContent("#report"),/Main document unavailable/);
});
test("rejects encryption, empty input, DTD, oversized XML, other formats",async()=>{
  assert.match(await read(part(xml("hidden"),undefined,0,1),false),/encrypted/);
  await read(Buffer.alloc(0),false);
  assert.match(await read(part("<!DOCTYPE x>"+xml("x")),false),/Unsupported/);
  assert.match(await read(part(xml("a".repeat(13*1024*1024))),false),/limit/);
  await read(part(xml("x")),false,"bad.doc");
});
test("sample, both downloads, reset and mobile width",async()=>{
  await page.setViewportSize({width:375,height:780});
  await load();
  await page.click("#demo");
  await page.waitForSelector("#preview");
  assert.equal(await page.evaluate(()=>document.body.scrollWidth<=innerWidth),true);
  for (const [button,target] of [["save","preview"],["log","report"]]){
    const download=page.waitForEvent("download");
    await page.click("#"+button);
    assert.equal(fs.readFileSync(await (await download).path(),"utf8"),await page.textContent("#"+target));
  }
  await page.click("#reset");
  assert.equal(await page.textContent("#preview"),"");
});
