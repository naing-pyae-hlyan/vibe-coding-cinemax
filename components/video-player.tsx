function isEmbedUrl(url: string) {
  return url.includes("youtube.com") || url.includes("youtu.be") || url.includes("vimeo.com");
}

function normalizeEmbedUrl(url: string) {
  if (url.includes("youtube.com/watch?v=")) {
    return url.replace("watch?v=", "embed/");
  }

  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1];
    return `https://www.youtube.com/embed/${id}`;
  }

  return url;
}

export function VideoPlayer({
  title,
  streamUrl,
  trailerUrl
}: {
  title: string;
  streamUrl?: string;
  trailerUrl?: string;
}) {
  const primaryUrl = streamUrl || trailerUrl;

  if (!primaryUrl) {
    return (
      <div className="surface-card flex min-h-[360px] items-center justify-center rounded-[2rem] p-6 text-center text-slate-300">
        Add a stream URL, HLS link, MP4 file, or trailer embed from the admin dashboard to start
        playback here.
      </div>
    );
  }

  if (isEmbedUrl(primaryUrl)) {
    return (
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-halo">
        <iframe
          src={normalizeEmbedUrl(primaryUrl)}
          title={`${title} player`}
          className="aspect-video w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-halo">
      <video controls playsInline className="aspect-video w-full bg-black">
        <source src={primaryUrl} />
        Your browser does not support embedded playback.
      </video>
    </div>
  );
}
