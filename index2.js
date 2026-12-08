
app.get("/video", (req, res) => {

    const videoPath = "./uploads/video.mp4";
    const stat = fs.statSync(videoPath);

    const fileSize = stat.size;
    const range = req.headers.range;

    if (!range) {
        return res.status(416).send("Range header required");
    }

    const parts = range.replace(/bytes=/, "").split("-");

    const start = parseInt(parts[0], 10);
    const end = parts[1]
        ? parseInt(parts[1], 10)
        : Math.min(start + 1024 * 1024 - 1, fileSize - 1);

    if (
        Number.isNaN(start) ||
        start < 0 ||
        start >= fileSize ||
        end < start ||
        end >= fileSize
    ) {
        return res.status(416).end();
    }

    const chunkSize = end - start + 1;

    res.writeHead(206, {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": chunkSize,
        "Content-Type": "video/mp4"
    });

    const stream = fs.createReadStream(videoPath, {
        start,
        end
    });

    stream.on("error", () => res.destroy());
    stream.pipe(res);
});
