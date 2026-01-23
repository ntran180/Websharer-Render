import express from 'express';
import fetch from 'node-fetch';
import { parse } from 'node-html-parser';

const router = express.Router();

router.get('/urls/preview', async (req, res, next) => {
    try{
    const url = req.query.url;

        const response = await fetch(url)
        const html = await response.text() // works

        const root = parse(html);

        const ogUrl = root.querySelector('meta[property="og:url"]')?.getAttribute('content');
        const ogTitle = root.querySelector('meta[property="og:title"]')?.getAttribute('content');
        const ogImage = root.querySelector('meta[property="og:image"]')?.getAttribute('content');
        const ogDescription = root.querySelector('meta[property="og:description"]')?.getAttribute('content');
        
        //backups
        const finalUrl = ogUrl || url;
        const finalTitle = ogTitle || root.querySelector('title')?.text || url;
        const finalImage = ogImage;
        const finalDescription = ogDescription;

        let previewHtml ='';

        previewHtml += `<div class="card">` //creative part
        previewHtml += `<div class="card-body">`
        //meta tag display to html
        previewHtml += `<a href="${finalUrl}">`;
        previewHtml += `<p><strong>${finalTitle}</strong></p>`;
        previewHtml += `</a>`;
        
        if(finalImage){
        previewHtml += `<img src="${finalImage}"
        style="max-height: 200px; max-width: 270px;">`;
        }
        if(finalDescription){
        previewHtml += `<p>${finalDescription}</p>`;
        }
        previewHtml += `</div>`
        previewHtml += `</div>`
        
        res.send(previewHtml);
       // res.send('Fetch works!')
    }catch(err){
        res.send('Fetch error');
    }
});

export default router;