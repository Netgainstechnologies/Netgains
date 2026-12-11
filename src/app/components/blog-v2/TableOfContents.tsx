import { BookOpen } from 'lucide-react';

interface TableOfContentsProps {
  items: string[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  return (
    <div className="pl-4 border-l-2 border-gray-300 p-6 mb-8 bg-white rounded-lg">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5 text-[#0060b4]" />
        <h2 className="text-xl font-semibold text-gray-900">
          In This Article
        </h2>
      </div>
      <ul className="space-y-2 text-gray-900 font-semibold leading-relaxed pl-5 list-disc">
        {items.map((item, index) => (
          <li key={index} className="text-gray-700">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
