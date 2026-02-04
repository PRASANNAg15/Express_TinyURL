import path from 'path';
import { fileURLToPath } from 'url';
import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
const __dirname=path.dirname(fileURLToPath(import.meta.url));
async function startServer(){
    const dbUrl={};
    const app=express()
    app.use(express.json());

    const vite=await createViteServer({
        server:{middlewareMode:true},
        appType:"custom",
    });

    app.use(vite.middlewares);

    app.post("/api/submit",(req,res)=>{
        const url=req.body.url;
        const short=Math.random().toString(36).substring(2,7);
        dbUrl[short]=url;
        return res.json({shortUrl:short});
     });
     app.get(/^(?!\/api).*/, async (req, res) => { 
    let html = fs.readFileSync(path.resolve(__dirname, "index.html"), "utf-8")
  html = await vite.transformIndexHtml(req.url, html)
  res.setHeader("Content-Type", "text/html")
  res.end(html)
})
     app.listen(3000, () => {
        console.log("Server is running at http://localhost:3000");
    });

}
startServer();