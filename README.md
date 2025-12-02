# 🎬 Watch Together

**Watch Together** is a **free and open-source** tool to stream a local movie and watch it together with friends directly in the browser.

---

## 📁 Setup

Put the movie you want to stream in the `public` folder as:

```
public/output.mp4
```

Browsers (including Chrome) only support **AAC audio inside MP4**, so convert your movie using:

```bash
ffmpeg -err_detect ignore_err -i input_video.ext -c:v libx264 -preset fast -crf 23 -profile:v high -level 4.1 -pix_fmt yuv420p -c:a aac -b:a 192k -ac 2 -movflags +faststart output.mp4
```

---

## ▶️ Run

### Terminal 1
```bash
node server.js
```

### Terminal 2
```bash
cloudflared tunnel --url http://localhost:3000
```

Share the generated URL and start watching together 🎉

![App Screenshot](assets/ss.png)