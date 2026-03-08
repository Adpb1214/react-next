import { Video } from "@/types/video";

interface VideoEmbedProps {
  video: Video;
}

export default function VideoEmbed({ video }: VideoEmbedProps) {
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="relative aspect-video bg-gray-100">
        <iframe
          src={`https://www.youtube.com/embed/${video.youtubeId}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">{video.title}</h3>
        {video.description && (
          <p className="mt-1 text-xs text-gray-500 line-clamp-2">{video.description}</p>
        )}
      </div>
    </div>
  );
}
