import Link from "next/link";
import { Topic } from "@/types/topic";
import { Badge } from "@/components/ui/Badge";

interface TopicCardProps {
  topic: Topic;
}

export default function TopicCard({ topic }: TopicCardProps) {
  return (
    <Link href={`/topics/${topic.slug}`} className="block group">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow h-full">
        {topic.icon && (
          <div className="text-3xl mb-3">{topic.icon}</div>
        )}
        <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
          {topic.title}
        </h3>
        <p className="mt-1.5 text-sm text-gray-500 line-clamp-2">{topic.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {topic.tags?.map((tag) => (
            <Badge key={tag} label={tag} variant="blue" />
          ))}
        </div>
      </div>
    </Link>
  );
}
